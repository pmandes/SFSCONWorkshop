import {  CurrentWeather } from '../../net/dto/WeatherDTO';

export interface IWeatherRemoteDataSource {

  getCurrentWeather(latitude: number, longitude: number): Promise<CurrentWeather>;

}