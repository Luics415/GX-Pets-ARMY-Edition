export type Hemisphere = 'north' | 'south';
export type Season = 'spring' | 'summer' | 'autumn' | 'winter';
export type WeatherKind = 'clear' | 'cloudy' | 'rain' | 'storm' | 'snow' | 'fog';
export type DayPhase = 'dawn' | 'day' | 'dusk' | 'night';

export interface WeatherSnapshot {
    kind: WeatherKind;
    temperatureC?: number;
    observedAt?: string;
    source?: 'manual' | 'provider';
    weatherCode?: number;
    description?: string;
    isDay?: boolean;
}

export interface EnvironmentSnapshot {
    localTime: string;
    hour: number;
    dayPhase: DayPhase;
    season: Season;
    weather: WeatherSnapshot;
}

export interface EnvironmentOptions {
    now?: Date;
    hemisphere?: Hemisphere;
    weather?: WeatherSnapshot;
}

export class EnvironmentState {
    private _hemisphere: Hemisphere;
    private _snapshot: EnvironmentSnapshot;

    constructor(options: EnvironmentOptions = {}) {
        this._hemisphere = options.hemisphere ?? 'north';
        this._snapshot = createEnvironmentSnapshot(
            options.now ?? new Date(),
            this._hemisphere,
            options.weather ?? { kind: 'clear', source: 'manual' },
        );
    }

    get snapshot(): EnvironmentSnapshot {
        return {
            ...this._snapshot,
            weather: { ...this._snapshot.weather },
        };
    }

    get hemisphere(): Hemisphere {
        return this._hemisphere;
    }

    setHemisphere(hemisphere: Hemisphere, now = new Date()): void {
        this._hemisphere = hemisphere;
        this.tick(now);
    }

    tick(now = new Date()): void {
        this._snapshot = createEnvironmentSnapshot(
            now,
            this._hemisphere,
            this._snapshot.weather,
        );
    }

    setWeather(weather: WeatherSnapshot, now = new Date()): void {
        this._snapshot = createEnvironmentSnapshot(now, this._hemisphere, weather);
    }
}

export function determineDayPhase(hour: number): DayPhase {
    if (hour >= 5 && hour < 8) return 'dawn';
    if (hour >= 8 && hour < 18) return 'day';
    if (hour >= 18 && hour < 21) return 'dusk';
    return 'night';
}

export function determineSeason(monthIndex: number, hemisphere: Hemisphere): Season {
    const northern: Season = monthIndex <= 1 || monthIndex === 11
        ? 'winter'
        : monthIndex <= 4
            ? 'spring'
            : monthIndex <= 7
                ? 'summer'
                : 'autumn';
    if (hemisphere === 'north') return northern;
    return northern === 'winter'
        ? 'summer'
        : northern === 'summer'
            ? 'winter'
            : northern === 'spring'
                ? 'autumn'
                : 'spring';
}

function createEnvironmentSnapshot(
    now: Date,
    hemisphere: Hemisphere,
    weather: WeatherSnapshot,
): EnvironmentSnapshot {
    const hour = now.getHours() + now.getMinutes() / 60;
    return {
        localTime: now.toISOString(),
        hour,
        dayPhase: determineDayPhase(hour),
        season: determineSeason(now.getMonth(), hemisphere),
        weather: { ...weather },
    };
}
