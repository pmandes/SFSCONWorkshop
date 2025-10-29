import { IWeatherRemoteDataSource } from './IWeatherRemoteDataSource';
import { WeatherAPI } from '../../net/WeatherAPI';
import { CurrentWeather } from '../../net/dto/WeatherDTO';

export class WeatherRemoteDataSource implements IWeatherRemoteDataSource {

  private api: WeatherAPI;

  constructor(weatherAPI: WeatherAPI) {
    this.api = weatherAPI;
  }

  async getCurrentWeather(latitude: number, longitude: number): Promise<CurrentWeather> {
    return this.api.getCurrentWeather(latitude, longitude);
  }
 }