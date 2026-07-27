'use strict';

(() => {
    const elements = {
        badge: document.querySelector('#statusBadge'),
        heartbeatAge: document.querySelector('#heartbeatAge'),
        frameAge: document.querySelector('#frameAge'),
        panelState: document.querySelector('#panelState'),
        petCount: document.querySelector('#petCount'),
        storageUse: document.querySelector('#storageUse'),
        permissionCount: document.querySelector('#permissionCount'),
        output: document.querySelector('#diagnosticOutput'),
        generatedAt: document.querySelector('#generatedAt'),
        message: document.querySelector('#message'),
        refresh: document.querySelector('#refreshButton'),
        copy: document.querySelector('#copyButton'),
        download: document.querySelector('#downloadButton'),
        backup: document.querySelector('#backupButton'),
        importButton: document.querySelector('#importButton'),
        importFile: document.querySelector('#importFile'),
        clearState: document.querySelector('#clearStateButton'),
        clearDiagnostics: document.querySelector('#clearDiagnosticsButton'),
        restoreSafety: document.querySelector('#restoreSafetyButton'),
        healthCheck: document.querySelector('#healthCheckButton'),
        releaseChannel: document.querySelector('#releaseChannel'),
        uncleanSessions: document.querySelector('#uncleanSessions'),
        assetFailures: document.querySelector('#assetFailures')
    };
    let latest;

    function send(message) {
        return new Promise((resolve) => {
            chrome.runtime.sendMessage(message, (response) => {
                if (chrome.runtime.lastError) {
                    resolve({ ok: false, error: chrome.runtime.lastError.message });
                    return;
                }
                resolve(response ?? { ok: false });
            });
        });
    }

    function ageLabel(timestamp) {
        if (!Number.isFinite(timestamp)) return 'sin datos';
        const age = Math.max(0, Date.now() - timestamp);
        if (age < 1000) return 'ahora';
        if (age < 60_000) return `${Math.round(age / 1000)} s`;
        return `${Math.round(age / 60_000)} min`;
    }

    function setBadge(kind, text) {
        elements.badge.className = `badge ${kind}`;
        elements.badge.textContent = text;
    }

    function render(data) {
        latest = data;
        const heartbeat = data?.heartbeat;
        const telemetry = heartbeat?.telemetry;
        const heartbeatAge = heartbeat?.receivedAt ? Date.now() - heartbeat.receivedAt : Number.POSITIVE_INFINITY;
        const frameAge = Number(telemetry?.lastFrameAgeMs);

        elements.heartbeatAge.textContent = ageLabel(heartbeat?.receivedAt);
        elements.frameAge.textContent = Number.isFinite(frameAge) ? `${Math.round(frameAge)} ms` : 'sin datos';
        elements.petCount.textContent = String(data?.savedStateSummary?.petCount ?? telemetry?.pets?.length ?? 0);
        const bytes = Number(data?.storage?.bytesInUse);
        elements.storageUse.textContent = Number.isFinite(bytes) ? `${Math.max(0.1, bytes / 1024).toFixed(1)} KB` : 'sin datos';
        const optionalCount = (data?.permissions?.permissions?.length || 0) + (data?.permissions?.origins?.length || 0);
        elements.permissionCount.textContent = String(optionalCount);
        elements.releaseChannel.textContent = String(telemetry?.release?.channel || data?.releaseHealth?.channel || 'STABLE').toUpperCase();
        elements.uncleanSessions.textContent = String(data?.sessionJournal?.possibleUncleanSessions ?? 0);
        const renderer = telemetry?.renderer || data?.panelDiagnostics?.renderer || {};
        const assetFailures = Number(renderer.failedSpriteCount || 0) + Number(renderer.failedDimensionCount || 0) + Number(telemetry?.session?.assetFailures || 0);
        elements.assetFailures.textContent = String(assetFailures);

        if (!heartbeat) {
            elements.panelState.textContent = 'sin latidos';
            setBadge('warn', 'Panel no observado');
        } else if (heartbeatAge > 7000) {
            elements.panelState.textContent = 'bloqueado o cerrado';
            setBadge('error', 'Latido detenido');
        } else if (telemetry?.visibility && telemetry.visibility !== 'visible') {
            elements.panelState.textContent = 'oculto y pausado';
            setBadge('ok', 'Panel en reposo');
        } else if (Number.isFinite(frameAge) && frameAge > 3500) {
            elements.panelState.textContent = 'frames detenidos';
            setBadge('warn', 'Motor detenido');
        } else {
            elements.panelState.textContent = telemetry?.visibility || 'activo';
            setBadge('ok', 'Panel respondiendo');
        }

        elements.generatedAt.textContent = data?.generatedAt || '';
        elements.output.textContent = JSON.stringify(data, null, 2);
    }

    async function runHealthCheck() {
        elements.message.textContent = 'Ejecutando revisión 1.0…';
        const response = await send({ type: 'GX_RUN_RC1_HEALTH_CHECK', localChecks: {} });
        if (!response?.ok) {
            elements.message.textContent = `No se pudo ejecutar la revisión: ${response?.error || 'error desconocido'}`;
            return;
        }
        const passed = Boolean(response.report?.passed);
        elements.message.textContent = passed ? 'Revisión 1.0 completada sin incidencias.' : 'La revisión 1.0 encontró elementos para revisar en el registro.';
        await refresh();
    }

    async function refresh() {
        elements.message.textContent = 'Actualizando…';
        const response = await send({ type: 'GX_GET_EXTERNAL_DIAGNOSTICS' });
        if (!response?.ok) {
            elements.message.textContent = `No se pudo leer el diagnóstico: ${response?.error || 'error desconocido'}`;
            setBadge('error', 'Error de lectura');
            return;
        }
        render(response);
        elements.message.textContent = 'Registro actualizado.';
    }

    async function copy() {
        const text = JSON.stringify(latest, null, 2);
        try {
            await navigator.clipboard.writeText(text);
            elements.message.textContent = 'Diagnóstico copiado.';
        } catch (_) {
            elements.message.textContent = 'No se pudo copiar; usa Guardar JSON.';
        }
    }

    function download() {
        const blob = new Blob([JSON.stringify(latest, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `gx-pets-diagnostic-${new Date().toISOString().replaceAll(':', '-')}.json`;
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        elements.message.textContent = 'Archivo JSON generado.';
    }


    async function exportProgress() {
        const response = await send({ type: 'GX_EXPORT_PRODUCT_STATE' });
        if (!response?.ok || !response.productState) {
            elements.message.textContent = 'No hay progreso guardado para exportar.';
            return;
        }
        const backup = response.backup || {
            format: 'gx-pets-backup',
            version: 1,
            exportedAt: response.exportedAt,
            extensionVersion: response.manifestVersion,
            productState: response.productState
        };
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `gx-pets-backup-${new Date().toISOString().slice(0, 10)}.json`;
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        elements.message.textContent = 'Copia de progreso generada.';
    }

    async function importProgress(file) {
        try {
            if (file.size > 5 * 1024 * 1024) throw new Error('El archivo supera el límite de 5 MB.');
            const text = await file.text();
            const parsed = JSON.parse(text);
            const productState = parsed?.format === 'gx-pets-backup' ? parsed.productState : parsed?.productState ?? parsed;
            const response = await send({ type: 'GX_IMPORT_PRODUCT_STATE', productState, backup: parsed?.format === 'gx-pets-backup' ? parsed : undefined });
            if (!response?.ok) throw new Error(response?.error || 'No se pudo importar.');
            elements.message.textContent = 'Progreso importado. Recarga GX Pets desde opera://extensions.';
            await refresh();
        } catch (error) {
            elements.message.textContent = `Respaldo rechazado: ${error.message || error}`;
        } finally {
            elements.importFile.value = '';
        }
    }

    async function restoreSafetyBackup() {
        if (!confirm('¿Restaurar el último respaldo automático? El estado actual será reemplazado.')) return;
        const response = await send({ type: 'GX_RESTORE_SAFETY_BACKUP' });
        elements.message.textContent = response?.ok
            ? 'Respaldo restaurado. Recarga GX Pets desde opera://extensions.'
            : `No se pudo restaurar: ${response?.error || 'sin respaldo disponible'}`;
        await refresh();
    }

    async function clearState() {
        if (!confirm('¿Borrar mascotas, monedas, logros y cosméticos guardados? La extensión no se desinstalará.')) return;
        const response = await send({ type: 'GX_CLEAR_PRODUCT_STATE' });
        elements.message.textContent = response?.ok
            ? 'Estado borrado. Recarga GX Pets desde opera://extensions.'
            : 'No se pudo borrar el estado.';
        await refresh();
    }

    async function clearDiagnostics() {
        const response = await send({ type: 'GX_CLEAR_DIAGNOSTICS' });
        elements.message.textContent = response?.ok ? 'Registros limpiados.' : 'No se pudieron limpiar los registros.';
        await refresh();
    }

    elements.healthCheck.addEventListener('click', runHealthCheck);
    elements.refresh.addEventListener('click', refresh);
    elements.copy.addEventListener('click', copy);
    elements.download.addEventListener('click', download);
    elements.backup.addEventListener('click', exportProgress);
    elements.importButton.addEventListener('click', () => elements.importFile.click());
    elements.importFile.addEventListener('change', () => {
        const [file] = elements.importFile.files;
        if (file) void importProgress(file);
    });
    elements.clearState.addEventListener('click', clearState);
    elements.restoreSafety.addEventListener('click', restoreSafetyBackup);
    elements.clearDiagnostics.addEventListener('click', clearDiagnostics);

    void refresh();
    setInterval(refresh, 3000);
})();
