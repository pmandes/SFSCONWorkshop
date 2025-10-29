import { CurrentWeather } from "../net/dto/WeatherDTO";


export interface WeatherData {
  currentWeather: CurrentWeather | null;
  lastUpdated: Date;
}