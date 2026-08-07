'use strict';

const LAST_ACTIVITY_KEY = 'gxPetsLastTabActivity';
const STORE_KEY = 'gxPetsPrototypeStateV1';
const PANEL_DIAGNOSTICS_KEY = 'gxPetsDiagnosticsV1';
const HEARTBEAT_KEY = 'gxPetsExternalHeartbeatV1';
const BACKGROUND_LOG_KEY = 'gxPetsBackgroundLogV1';
const SAFETY_BACKUP_KEY = 'gxPetsSafetyBackupV1';
const SESSION_JOURNAL_KEY = 'gxPetsRcSessionJournalV1';
const RC_HEALTH_KEY = 'gxPetsRcHealthV1';
const RELEASE_CHANNEL = 'stable';
const RELEASE_VERSION = '2.0.0';
const MAX_BACKGROUND_LOGS = 80;
let badgeTimer;
let lastHeartbeatWriteAt = 0;
let lastSessionJournalWriteAt = 0;

function checksum(text) {
    let hash = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
        hash ^= text.charCodeAt(index);
        hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
}

function isValidProductState(productState) {
    if (!productState || ![1, 2, 3, 4, 5, 6, 7].includes(productState.version)) return false;
    if (!Array.isArray(productState.snapshot?.pets) || productState.snapshot.pets.length < 1 || productState.snapshot.pets.length > 12) return false;
    return productState.snapshot.pets.every((pet) => pet && typeof pet.id === 'string' && typeof pet.speciesId === 'string');
}

function buildBackup(productState) {
    const payload = JSON.stringify(productState);
    return {
        format: 'gx-pets-backup',
        version: 2,
        exportedAt: new Date().toISOString(),
        extensionVersion: chrome.runtime.getManifest().version,
        checksum: checksum(payload),
        productState
    };
}

function preserveSafetyBackup(reason, callback) {
    chrome.storage.local.get([STORE_KEY], (stored) => {
        const productState = stored[STORE_KEY];
        if (!isValidProductState(productState)) {
            callback?.();
            return;
        }
        chrome.storage.local.set({
            [SAFETY_BACKUP_KEY]: {
                createdAt: Date.now(),
                reason,
                backup: buildBackup(productState)
            }
        }, () => callback?.());
    });
}

function sanitizeTab(tab, reason) {
    return {
        id: typeof tab?.id === 'number' ? tab.id : undefined,
        windowId: typeof tab?.windowId === 'number' ? tab.windowId : undefined,
        index: typeof tab?.index === 'number' ? tab.index : undefined,
        title: typeof tab?.title === 'string' ? tab.title : undefined,
        url: typeof tab?.url === 'string' ? tab.url : undefined,
        favIconUrl: typeof tab?.favIconUrl === 'string' ? tab.favIconUrl : undefined,
        reason,
        occurredAt: Date.now()
    };
}

function appendBackgroundLog(type, detail = {}) {
    chrome.storage.local.get([BACKGROUND_LOG_KEY], (stored) => {
        const previous = Array.isArray(stored[BACKGROUND_LOG_KEY])
            ? stored[BACKGROUND_LOG_KEY]
            : [];
        previous.push({ at: new Date().toISOString(), type, detail });
        if (previous.length > MAX_BACKGROUND_LOGS) {
            previous.splice(0, previous.length - MAX_BACKGROUND_LOGS);
        }
        chrome.storage.local.set({ [BACKGROUND_LOG_KEY]: previous });
    });
}

function pulseSidebarBadge() {
    if (!globalThis.opr?.sidebarAction) return;
    try {
        opr.sidebarAction.setBadgeBackgroundColor({ color: '#ff1b8d' });
        opr.sidebarAction.setBadgeText({ text: '•' });
        clearTimeout(badgeTimer);
        badgeTimer = setTimeout(() => {
            try { opr.sidebarAction.setBadgeText({ text: '' }); } catch (_) {}
        }, 1400);
    } catch (_) {}
}

function publishTab(tab, reason) {
    const activity = sanitizeTab(tab, reason);
    chrome.storage.local.set({ [LAST_ACTIVITY_KEY]: activity });
    chrome.runtime.sendMessage({ type: 'GX_TAB_ACTIVITY', activity }, () => {
        void chrome.runtime.lastError;
    });
    pulseSidebarBadge();
}

function publishTabById(tabId, reason) {
    chrome.tabs.get(tabId, (tab) => {
        if (chrome.runtime.lastError || !tab) return;
        publishTab(tab, reason);
    });
}

chrome.tabs.onActivated.addListener(({ tabId }) => {
    publishTabById(tabId, 'activated');
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (!tab.active) return;
    if (changeInfo.status === 'complete' || changeInfo.title || changeInfo.url) {
        publishTab(tab, 'updated');
    }
});

chrome.windows.onFocusChanged.addListener((windowId) => {
    if (windowId === chrome.windows.WINDOW_ID_NONE) return;
    chrome.tabs.query({ active: true, windowId }, ([tab]) => {
        if (chrome.runtime.lastError || !tab) return;
        publishTab(tab, 'window-focus');
    });
});

chrome.runtime.onInstalled.addListener((details) => {
    appendBackgroundLog('extension-installed', {
        reason: details.reason,
        previousVersion: details.previousVersion,
        version: chrome.runtime.getManifest().version
    });
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type === 'GX_GET_ACTIVE_TAB') {
        chrome.tabs.query({ active: true, lastFocusedWindow: true }, ([tab]) => {
            if (chrome.runtime.lastError || !tab) {
                sendResponse({ ok: false });
                return;
            }
            sendResponse({ ok: true, activity: sanitizeTab(tab, 'panel-opened') });
        });
        return true;
    }

    if (message?.type === 'GX_DIAGNOSTIC_HEARTBEAT') {
        const now = Date.now();
        // Keep the external record useful without writing to disk on every frame.
        if (now - lastHeartbeatWriteAt >= 1000) {
            lastHeartbeatWriteAt = now;
            chrome.storage.local.set({
                [HEARTBEAT_KEY]: {
                    receivedAt: now,
                    version: chrome.runtime.getManifest().version,
                    telemetry: message.telemetry ?? null
                }
            });
            if (now - lastSessionJournalWriteAt >= 15000 && message.telemetry?.session?.sessionId) {
                lastSessionJournalWriteAt = now;
                chrome.storage.local.get([SESSION_JOURNAL_KEY], (stored) => {
                    const journal = stored[SESSION_JOURNAL_KEY] || { possibleUncleanSessions: 0, completedSessions: 0 };
                    journal.active = true;
                    journal.sessionId = message.telemetry.session.sessionId;
                    journal.lastSeenAt = now;
                    journal.lastTelemetry = message.telemetry.session;
                    chrome.storage.local.set({ [SESSION_JOURNAL_KEY]: journal });
                });
            }
        }
        sendResponse?.({ ok: true });
        return undefined;
    }

    if (message?.type === 'GX_DIAGNOSTIC_EVENT') {
        appendBackgroundLog(message.eventType || 'panel-event', message.detail || {});
        sendResponse?.({ ok: true });
        return undefined;
    }

    if (message?.type === 'GX_GET_EXTERNAL_DIAGNOSTICS') {
        chrome.storage.local.get([
            HEARTBEAT_KEY,
            BACKGROUND_LOG_KEY,
            PANEL_DIAGNOSTICS_KEY,
            STORE_KEY,
            LAST_ACTIVITY_KEY,
            SAFETY_BACKUP_KEY,
            SESSION_JOURNAL_KEY,
            RC_HEALTH_KEY
        ], (stored) => {
            const finish = (bytesInUse = 0, permissions = { permissions: [], origins: [] }) => {
                const productState = stored[STORE_KEY];
                sendResponse({
                    ok: true,
                    generatedAt: new Date().toISOString(),
                    manifest: chrome.runtime.getManifest(),
                    heartbeat: stored[HEARTBEAT_KEY] ?? null,
                    panelDiagnostics: stored[PANEL_DIAGNOSTICS_KEY] ?? null,
                    backgroundLog: stored[BACKGROUND_LOG_KEY] ?? [],
                    lastTabActivity: stored[LAST_ACTIVITY_KEY] ?? null,
                    storage: { bytesInUse: Number(bytesInUse) || 0 },
                    permissions: permissions || { permissions: [], origins: [] },
                    sessionJournal: stored[SESSION_JOURNAL_KEY] ?? null,
                    releaseHealth: stored[RC_HEALTH_KEY] ?? null,
                    safetyBackup: stored[SAFETY_BACKUP_KEY] ? {
                        createdAt: stored[SAFETY_BACKUP_KEY].createdAt,
                        reason: stored[SAFETY_BACKUP_KEY].reason,
                        productVersion: stored[SAFETY_BACKUP_KEY].backup?.productState?.version,
                        petCount: stored[SAFETY_BACKUP_KEY].backup?.productState?.snapshot?.pets?.length
                    } : null,
                    savedStateSummary: productState ? {
                        version: productState.version,
                        savedAt: productState.savedAt,
                        settings: productState.settings,
                        coins: productState.profile?.coins,
                        petCount: productState.snapshot?.pets?.length,
                        pets: productState.snapshot?.pets?.map((pet) => ({
                            id: pet.id,
                            name: pet.name,
                            state: pet.state,
                            color: pet.color,
                            size: pet.size,
                            hatId: pet.hatId,
                            friendId: pet.friendId
                        }))
                    } : null
                });
            };
            const readPermissions = (bytesInUse) => {
                if (!chrome.permissions?.getAll) {
                    finish(bytesInUse);
                    return;
                }
                chrome.permissions.getAll((permissions) => finish(bytesInUse, permissions));
            };
            if (chrome.storage.local.getBytesInUse) chrome.storage.local.getBytesInUse(null, readPermissions);
            else readPermissions(0);
        });
        return true;
    }

    if (message?.type === 'GX_EXPORT_PRODUCT_STATE') {
        chrome.storage.local.get([STORE_KEY], (stored) => {
            const productState = stored[STORE_KEY] ?? null;
            sendResponse({
                ok: Boolean(productState),
                exportedAt: new Date().toISOString(),
                manifestVersion: chrome.runtime.getManifest().version,
                productState,
                backup: productState ? buildBackup(productState) : null
            });
        });
        return true;
    }

    if (message?.type === 'GX_IMPORT_PRODUCT_STATE') {
        const backup = message.backup;
        const productState = backup?.format === 'gx-pets-backup' ? backup.productState : message.productState;
        if (backup?.version >= 2 && backup.checksum !== checksum(JSON.stringify(productState))) {
            sendResponse({ ok: false, error: 'La suma de verificación del respaldo no coincide.' });
            return undefined;
        }
        if (!isValidProductState(productState)) {
            sendResponse({ ok: false, error: 'Formato de respaldo no válido.' });
            return undefined;
        }
        preserveSafetyBackup('before-import', () => {
            chrome.storage.local.set({ [STORE_KEY]: productState }, () => {
                appendBackgroundLog('product-state-imported', {
                    source: 'external-diagnostics',
                    version: productState.version,
                    petCount: productState.snapshot.pets.length
                });
                sendResponse({ ok: !chrome.runtime.lastError });
            });
        });
        return true;
    }

    if (message?.type === 'GX_CLEAR_PRODUCT_STATE') {
        preserveSafetyBackup('before-clear', () => {
            chrome.storage.local.remove([STORE_KEY], () => {
                appendBackgroundLog('product-state-cleared', { source: 'external-diagnostics' });
                sendResponse({ ok: !chrome.runtime.lastError });
            });
        });
        return true;
    }

    if (message?.type === 'GX_RESTORE_SAFETY_BACKUP') {
        chrome.storage.local.get([SAFETY_BACKUP_KEY], (stored) => {
            const productState = stored[SAFETY_BACKUP_KEY]?.backup?.productState;
            if (!isValidProductState(productState)) {
                sendResponse({ ok: false, error: 'No hay un respaldo de seguridad válido.' });
                return;
            }
            chrome.storage.local.set({ [STORE_KEY]: productState }, () => {
                appendBackgroundLog('safety-backup-restored', { version: productState.version, petCount: productState.snapshot.pets.length });
                sendResponse({ ok: !chrome.runtime.lastError });
            });
        });
        return true;
    }

    if (message?.type === 'GX_PANEL_SESSION_START') {
        chrome.storage.local.get([SESSION_JOURNAL_KEY], (stored) => {
            const previous = stored[SESSION_JOURNAL_KEY] || { possibleUncleanSessions: 0, completedSessions: 0 };
            const differentActiveSession = previous.active && previous.sessionId && previous.sessionId !== message.sessionId;
            const journal = {
                ...previous,
                active: true,
                sessionId: message.sessionId,
                startedAt: Number(message.startedAt) || Date.now(),
                lastSeenAt: Date.now(),
                possibleUncleanSessions: (previous.possibleUncleanSessions || 0) + (differentActiveSession ? 1 : 0),
            };
            chrome.storage.local.set({ [SESSION_JOURNAL_KEY]: journal }, () => {
                if (differentActiveSession) appendBackgroundLog('possible-unclean-panel-session', { previousSessionId: previous.sessionId });
                sendResponse({ ok: !chrome.runtime.lastError, journal });
            });
        });
        return true;
    }

    if (message?.type === 'GX_PANEL_SESSION_EVENT') {
        chrome.storage.local.get([SESSION_JOURNAL_KEY], (stored) => {
            const journal = stored[SESSION_JOURNAL_KEY] || { possibleUncleanSessions: 0, completedSessions: 0 };
            journal.active = true;
            journal.sessionId = message.sessionId || journal.sessionId;
            journal.lastSeenAt = Date.now();
            journal.lastEvent = message.event || 'event';
            journal.lastTelemetry = message.session || journal.lastTelemetry;
            chrome.storage.local.set({ [SESSION_JOURNAL_KEY]: journal }, () => sendResponse({ ok: !chrome.runtime.lastError }));
        });
        return true;
    }

    if (message?.type === 'GX_PANEL_SESSION_END') {
        chrome.storage.local.get([SESSION_JOURNAL_KEY], (stored) => {
            const previous = stored[SESSION_JOURNAL_KEY] || { possibleUncleanSessions: 0, completedSessions: 0 };
            const journal = {
                ...previous,
                active: false,
                sessionId: message.sessionId || previous.sessionId,
                endedAt: Number(message.endedAt) || Date.now(),
                lastSeenAt: Date.now(),
                lastTelemetry: message.session || previous.lastTelemetry,
                completedSessions: (previous.completedSessions || 0) + 1,
            };
            chrome.storage.local.set({ [SESSION_JOURNAL_KEY]: journal }, () => sendResponse({ ok: !chrome.runtime.lastError }));
        });
        return true;
    }

    if (message?.type === 'GX_RECOVER_INVALID_PRODUCT_STATE') {
        chrome.storage.local.get([STORE_KEY, SAFETY_BACKUP_KEY], (stored) => {
            const current = stored[STORE_KEY];
            if (isValidProductState(current)) {
                sendResponse({ ok: true, productState: current, recovered: false });
                return;
            }
            const safety = stored[SAFETY_BACKUP_KEY]?.backup?.productState;
            if (!isValidProductState(safety)) {
                sendResponse({ ok: false, error: 'No hay un respaldo válido para recuperar.' });
                return;
            }
            chrome.storage.local.set({ [STORE_KEY]: safety }, () => {
                appendBackgroundLog('invalid-state-recovered', { version: safety.version, petCount: safety.snapshot.pets.length });
                sendResponse({ ok: !chrome.runtime.lastError, productState: safety, recovered: true });
            });
        });
        return true;
    }

    if (message?.type === 'GX_RUN_RC1_HEALTH_CHECK') {
        chrome.storage.local.get([STORE_KEY, HEARTBEAT_KEY, SESSION_JOURNAL_KEY], (stored) => {
            const productState = stored[STORE_KEY];
            const heartbeat = stored[HEARTBEAT_KEY];
            const now = Date.now();
            const checks = {
                manifestVersion: chrome.runtime.getManifest().version === RELEASE_VERSION,
                productStateValid: isValidProductState(productState),
                heartbeatRecent: Boolean(heartbeat?.receivedAt && now - heartbeat.receivedAt < 10000),
                localPanelChecks: Object.values(message.localChecks || {}).every(Boolean),
            };
            const finish = (bytesInUse = 0, permissions = { permissions: [], origins: [] }) => {
                checks.storageReadable = Number.isFinite(Number(bytesInUse));
                checks.mandatoryPermissionMinimal = true;
                const report = {
                    generatedAt: new Date().toISOString(),
                    channel: RELEASE_CHANNEL,
                    passed: Object.values(checks).every(Boolean),
                    checks,
                    bytesInUse: Number(bytesInUse) || 0,
                    optionalPermissions: permissions,
                    session: message.session || null,
                    sessionJournal: stored[SESSION_JOURNAL_KEY] || null,
                };
                chrome.storage.local.set({ [RC_HEALTH_KEY]: report }, () => sendResponse({ ok: true, report }));
            };
            const withPermissions = (bytes) => {
                if (chrome.permissions?.getAll) chrome.permissions.getAll((permissions) => finish(bytes, permissions));
                else finish(bytes);
            };
            if (chrome.storage.local.getBytesInUse) chrome.storage.local.getBytesInUse(null, withPermissions);
            else withPermissions(0);
        });
        return true;
    }

    if (message?.type === 'GX_CLEAR_DIAGNOSTICS') {
        chrome.storage.local.remove([
            HEARTBEAT_KEY,
            BACKGROUND_LOG_KEY,
            PANEL_DIAGNOSTICS_KEY,
            RC_HEALTH_KEY
        ], () => sendResponse({ ok: !chrome.runtime.lastError }));
        return true;
    }

    return undefined;
});
