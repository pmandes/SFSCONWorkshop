import { WeatherData, WeatherRepository } from '@mymeteo/data';

const LOG_TAG = 'WeatherViewModel';

export class WeatherViewModel {
  private repository?: WeatherRepository;

  constructor(repository: WeatherRepository) {
    console.debug(`[${LOG_TAG}] created...`);
    this.repository = repository;
  }

  async getWeatherData(lat: number, long: number): Promise<WeatherData> {

    console.info(`[${LOG_TAG}] getWeatherData called for lat: ${lat}  long: ${long})`);

    if (!this.repository) {
      console.error(`[${LOG_TAG}] No repository. Returning empty WeatherData.`);
      return { currentWeather: null, lastUpdated: null };
    }

    try {

      const weatherData = await this.repository.getWeatherData(lat, long);

      console.info(`[${LOG_TAG}] getWeatherData -> Received data: ${JSON.stringify(weatherData)}`);

      return weatherData;

    } catch (err) {
      console.error(`[${LOG_TAG}] getWeatherData error: `, err);
      return { currentWeather: null, lastUpdated: null };
    }
  }
}

export let weatherViewModel: WeatherViewModel = new WeatherViewModel(globalThis.weatherRepository);
