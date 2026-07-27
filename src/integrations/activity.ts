export type VirtualTargetKind = 'cursor' | 'tab' | 'notification';

export interface VirtualTarget {
    kind: VirtualTargetKind;
    x: number;
    bottom: number;
    active: boolean;
    id?: string;
    label?: string;
    metadata?: Readonly<Record<string, string>>;
}

export interface BrowserActivitySnapshot {
    activeTab?: {
        id?: number;
        title?: string;
        url?: string;
        favIconUrl?: string;
    };
    cursor?: VirtualTarget;
    tabTarget?: VirtualTarget;
    notificationTarget?: VirtualTarget;
}

export interface BrowserActivitySource {
    start(onActivity: (activity: BrowserActivitySnapshot) => void): void | Promise<void>;
    stop(): void | Promise<void>;
}
