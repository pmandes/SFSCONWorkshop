@Entry
@Component
struct Index {

  aboutToAppear(): void {
    console.debug("Index page is about to appear...");
  }

  build() {
    Column() {

      //... UI components

      Flex({
        alignItems: ItemAlign.Center,
        justifyContent: FlexAlign.Center
      }) {
        Text("Hello SFSCON ;)").fontSize(36);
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
}
