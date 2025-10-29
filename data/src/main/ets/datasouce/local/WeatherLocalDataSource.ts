import { WeatherData } from '../../model/WeatherData';
import { IWeatherLocalDataSource } from './IWeatherLocalDataSource';


export class WeatherLocalDataSource implements IWeatherLocalDataSource {

  constructor() {

  }

  async getWeatherData(cityId: number): Promise<WeatherData> {

    // const [ weather, forecast ] = await Promise.all([
    //   this.weatherDAO.getWeatherByCityId(cityId),
    //   this.forecastDAO.getForecastByCityId(cityId)
    // ]);

    //console.error("LOAD: weather: " + JSON.stringify(weather) + ", forecast: " + JSON.stringify(forecast));

    return {
      currentWeather: null,
      lastUpdated: null,
    }
  }
}