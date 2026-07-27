import type { WeatherSnapshot } from '../environment/environment';

export interface WeatherLocation {
    latitude?: number;
    longitude?: number;
    city?: string;
    countryCode?: string;
}

export interface WeatherProvider {
    readonly id: string;
    getCurrent(location: WeatherLocation, signal?: AbortSignal): Promise<WeatherSnapshot>;
}

export class ManualWeatherProvider implements WeatherProvider {
    readonly id = 'manual';

    constructor(private weather: WeatherSnapshot = { kind: 'clear', source: 'manual' }) {}

    set(weather: WeatherSnapshot): void {
        this.weather = { ...weather, source: 'manual' };
    }

    async getCurrent(_location: WeatherLocation): Promise<WeatherSnapshot> {
        return { ...this.weather, source: 'manual' };
    }
}
