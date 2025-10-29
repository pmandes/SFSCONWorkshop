import { WeatherData } from '../../model/WeatherData';

export interface IWeatherLocalDataSource {

  getWeatherData(cityId: number): Promise<WeatherData>;
}