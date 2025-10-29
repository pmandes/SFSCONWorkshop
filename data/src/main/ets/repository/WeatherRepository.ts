import { IWeatherLocalDataSource } from "../datasouce/local/IWeatherLocalDataSource";
import { IWeatherRemoteDataSource } from "../datasouce/remote/IWeatherRemoteDataSource";
import { WeatherData } from "../model/WeatherData";

export class WeatherRepository {

  private remoteDataSource: IWeatherRemoteDataSource;
  private localDataSource: IWeatherLocalDataSource;

  constructor(remoteDataSource: IWeatherRemoteDataSource, localDataSource: IWeatherLocalDataSource) {
    this.remoteDataSource = remoteDataSource;
    this.localDataSource = localDataSource;
  }

  async getWeatherData(latitude: number, longitude: number): Promise<WeatherData> {

    const [ currentWeather ] = await Promise.all([
      this.remoteDataSource.getCurrentWeather(latitude, longitude),
      //this.remoteDataSource.getForecast(city.lat, city.lon)
    ]);

    const lastUpdated = new Date();

    return { currentWeather, lastUpdated };
  }
}