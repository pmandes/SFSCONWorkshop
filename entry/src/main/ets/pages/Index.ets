import { City, CurrentWeather, WeatherData } from '@mymeteo/data';
import { CurrentWeatherComponent } from '../view/CurrentWeatherComponent';
import { weatherViewModel, WeatherViewModel } from '../viewmodel/WeatherViewModel';

@Entry
@Component
struct Index {
  @State currentWeather?: CurrentWeather = undefined;
  @State city?: City = undefined;

  aboutToAppear(): void {
    console.debug("Index page is about to appear...");
    this.fetchWeather();
  }

  build() {
    Column() {

      //... UI components

      //Text(JSON.stringify(this.currentWeather)).fontSize(10);

      if (this.currentWeather) {
        CurrentWeatherComponent({ city: this.city, currentWeather: this.currentWeather })
      }

    }.margin( { bottom: 64  } ).padding( 16 )
    .linearGradient({
      direction: GradientDirection.RightBottom,
      colors: [['#ffcad8ea', 0.0], ['#ff2f6ba7', 1.0]]
    })
    .height("100%")
  }

  onPageShow(): void {
    console.debug("Index page: onPageShow...");
  }

  onBackPress(): boolean | void {
    console.debug("Index page: onBackPress...");
  }

  async fetchWeather() {

    this.city = {
      name: "Bolzano",
      lat: 46.491592898281766,
      lon: 11.342007045440635,
    };

    const data = await weatherViewModel.getWeatherData(this.city.lat, this.city.lon);
    this.currentWeather = data.currentWeather;
  }
}
