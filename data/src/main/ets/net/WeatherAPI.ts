import http from '@ohos.net.http';
import { CurrentWeather } from './dto/WeatherDTO';

import { makeHttpRequest } from './makeHttpRequest';

export const BASE_API_OPEN_METEO_URL: string = 'https://api.open-meteo.com';

export class WeatherAPI {

  private API_CURRENT_WEATHER_URL: string = `${BASE_API_OPEN_METEO_URL}/v1/forecast?latitude={latitude}&longitude={longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m&forecast_days=1`;

  async getCurrentWeather(latitude: number, longitude: number): Promise<CurrentWeather> {

    const url = this.API_CURRENT_WEATHER_URL
      .replace('{latitude}', latitude.toString())
      .replace('{longitude}', longitude.toString());

    const currentWeather = await makeHttpRequest<CurrentWeather>(url, http.RequestMethod.GET);
    currentWeather.last_update = new Date();

    return currentWeather;
  }

}