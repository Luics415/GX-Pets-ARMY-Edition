import type { WeatherKind, WeatherSnapshot } from '../environment/environment';
import type { WeatherLocation, WeatherProvider } from './provider';

export interface OpenMeteoLocation {
    id?: number;
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
    countryCode?: string;
    admin1?: string;
    timezone?: string;
}

export interface OpenMeteoProviderOptions {
    fetcher?: typeof fetch;
    language?: string;
}

interface GeocodingResult {
    id?: number;
    name?: string;
    latitude?: number;
    longitude?: number;
    country?: string;
    country_code?: string;
    admin1?: string;
    timezone?: string;
}

interface ForecastResponse {
    current?: {
        time?: string;
        temperature_2m?: number;
        weather_code?: number;
        cloud_cover?: number;
        precipitation?: number;
        rain?: number;
        snowfall?: number;
        is_day?: number;
    };
}

export class OpenMeteoWeatherProvider implements WeatherProvider {
    readonly id = 'open-meteo';
    private readonly fetcher: typeof fetch;
    private readonly language: string;

    constructor(options: OpenMeteoProviderOptions = {}) {
        const candidate = options.fetcher ?? globalThis.fetch;
        if (typeof candidate !== 'function') throw new Error('A fetch implementation is required.');
        this.fetcher = candidate.bind(globalThis);
        this.language = options.language ?? 'es';
    }

    async searchCity(query: string, signal?: AbortSignal): Promise<readonly OpenMeteoLocation[]> {
        const name = query.trim();
        if (name.length < 2) return [];
        const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
        url.searchParams.set('name', name);
        url.searchParams.set('count', '6');
        url.searchParams.set('language', this.language);
        url.searchParams.set('format', 'json');
        const response = await this.fetcher(url, signal ? { signal } : undefined);
        if (!response.ok) throw new Error(`Open-Meteo geocoding failed: HTTP ${response.status}`);
        const payload = await response.json() as { results?: GeocodingResult[] };
        return (payload.results ?? []).flatMap((result) => {
            if (!result.name || !Number.isFinite(result.latitude) || !Number.isFinite(result.longitude)) return [];
            const location: OpenMeteoLocation = {
                name: result.name,
                latitude: Number(result.latitude),
                longitude: Number(result.longitude),
            };
            if (Number.isFinite(result.id)) location.id = Number(result.id);
            if (result.country) location.country = result.country;
            if (result.country_code) location.countryCode = result.country_code;
            if (result.admin1) location.admin1 = result.admin1;
            if (result.timezone) location.timezone = result.timezone;
            return [location];
        });
    }

    async getCurrent(location: WeatherLocation, signal?: AbortSignal): Promise<WeatherSnapshot> {
        if (!Number.isFinite(location.latitude) || !Number.isFinite(location.longitude)) {
            throw new Error('Open-Meteo requires latitude and longitude.');
        }
        const url = new URL('https://api.open-meteo.com/v1/forecast');
        url.searchParams.set('latitude', String(location.latitude));
        url.searchParams.set('longitude', String(location.longitude));
        url.searchParams.set('current', [
            'temperature_2m',
            'weather_code',
            'cloud_cover',
            'precipitation',
            'rain',
            'snowfall',
            'is_day',
        ].join(','));
        url.searchParams.set('timezone', 'auto');
        url.searchParams.set('forecast_days', '1');
        const response = await this.fetcher(url, signal ? { signal } : undefined);
        if (!response.ok) throw new Error(`Open-Meteo forecast failed: HTTP ${response.status}`);
        const payload = await response.json() as ForecastResponse;
        const current = payload.current;
        if (!current) throw new Error('Open-Meteo did not return current weather.');
        const weatherCode = Number(current.weather_code ?? 0);
        const details: { cloudCover?: number; precipitation?: number; rain?: number; snowfall?: number } = {};
        if (Number.isFinite(current.cloud_cover)) details.cloudCover = Number(current.cloud_cover);
        if (Number.isFinite(current.precipitation)) details.precipitation = Number(current.precipitation);
        if (Number.isFinite(current.rain)) details.rain = Number(current.rain);
        if (Number.isFinite(current.snowfall)) details.snowfall = Number(current.snowfall);
        const kind = mapWmoWeatherCode(weatherCode, details);
        return {
            kind,
            source: 'provider',
            ...(Number.isFinite(current.temperature_2m) ? { temperatureC: Number(current.temperature_2m) } : {}),
            ...(current.time ? { observedAt: current.time } : {}),
            weatherCode,
            description: weatherKindLabel(kind),
            ...(Number.isFinite(current.is_day) ? { isDay: Number(current.is_day) === 1 } : {}),
        };
    }
}

export function mapWmoWeatherCode(
    weatherCode: number,
    details: { cloudCover?: number; precipitation?: number; rain?: number; snowfall?: number } = {},
): WeatherKind {
    if ([95, 96, 99].includes(weatherCode)) return 'storm';
    if ([71, 73, 75, 77, 85, 86].includes(weatherCode) || Number(details.snowfall ?? 0) > 0) return 'snow';
    if ([45, 48].includes(weatherCode)) return 'fog';
    if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) return 'rain';
    if (Number(details.rain ?? details.precipitation ?? 0) > 0) return 'rain';
    if ([1, 2, 3].includes(weatherCode) || Number(details.cloudCover ?? 0) >= 45) return 'cloudy';
    return 'clear';
}

function weatherKindLabel(kind: WeatherKind): string {
    return {
        clear: 'Despejado',
        cloudy: 'Nublado',
        rain: 'Lluvia',
        storm: 'Tormenta',
        snow: 'Nieve',
        fog: 'Niebla',
    }[kind];
}
