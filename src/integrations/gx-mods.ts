/**
 * GX Mods are packaged separately from browser extensions. This descriptor lets
 * GX Pets generate a companion mod manifest without coupling the engine to an
 * undocumented runtime bridge.
 */
export interface GxModCompanionDescriptor {
    name: string;
    description: string;
    author: string;
    version: string;
    theme?: {
        dark?: string;
        light?: string;
    };
    backgroundMusic?: readonly string[];
    browserSounds?: Readonly<Record<string, readonly string[]>>;
    keyboardSounds?: Readonly<Record<string, readonly string[]>>;
    wallpaper?: {
        dark?: string;
        light?: string;
    };
}

export function createGxModCompanionManifest(descriptor: GxModCompanionDescriptor): Record<string, unknown> {
    return {
        manifest_version: 3,
        name: descriptor.name,
        description: descriptor.description,
        author: descriptor.author,
        version: descriptor.version,
        mod: {
            theme: descriptor.theme,
            background_music: descriptor.backgroundMusic,
            browser_sounds: descriptor.browserSounds,
            keyboard_sounds: descriptor.keyboardSounds,
            wallpaper: descriptor.wallpaper,
        },
    };
}
