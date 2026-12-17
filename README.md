# İl ve ilçe hava durumu

ASP.NET Core MVC uygulaması, seçilen il ve ilçe için Meteoroloji Genel Müdürlüğünün tahmin sayfasını Selenium ile Chrome üzerinden açar. [HomeController](havadurumuson/Controllers/HomeController.cs) tarayıcı işlemlerini yürütür. Sonucu [Razor görünümleri](havadurumuson/Views) gösterir.

## Yerel çalıştırma

Proje .NET 10 hedefler. Uyumlu SDK ve ASP.NET Core çalışma zamanı, Google Chrome ve uyumlu bir ChromeDriver gerekir. İlk çalıştırmada sürücü indirmek için ağ erişimi gerekebilir.

```sh
dotnet restore havadurumuson.sln
dotnet run --project havadurumuson/havadurumuson.csproj
```

Terminaldeki adresi açıp bir il ve ilçe seç. Sonuç boşsa önce aynı konumu [MGM tahmin sayfasında](https://www.mgm.gov.tr/tahmin/il-ve-ilceler.aspx) kontrol et. Sayfa yapısı değiştiğinde Selenium seçicilerini güncellemek gerekebilir.

## İlgili proje

[React ve .NET sürümü](https://github.com/alikorogluts/weather-app-tsx-.net) ayrı bir API ve Vite istemcisi kullanır.
