import { CurrentWeather, WeatherData } from '@mymeteo/data';
import { weatherViewModel, WeatherViewModel } from '../viewmodel/WeatherViewModel';

@Entry
@Component
struct Index {

  @State weatherData?: WeatherData = undefined;

  aboutToAppear(): void {
    console.debug("Index page is about to appear...");
    this.fetchWeather();
  }

  build() {
    Column() {

      //... UI components

      Flex({
        alignItems: ItemAlign.Center,
        justifyContent: FlexAlign.Center
      }) {
        //Text("Hello SFSCON ;)");

        Text(JSON.stringify(this.weatherData));

      }
      .flexGrow(1)

    }
    .margin({ bottom: 64 })
    .padding( 16 )
    .height('100%')
  }

  onPageShow(): void {
    console.debug("Index page: onPageShow...");
  }

  onBackPress(): boolean | void {
    console.debug("Index page: onBackPress...");
  }

  async fetchWeather() {
    this.weatherData = await weatherViewModel.getWeatherData(46.491592898281766, 11.342007045440635);
  }
}
