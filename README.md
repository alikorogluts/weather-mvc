# Weather MVC — Original Project Archive

> **The maintained combined application is now [Weather Dashboard](https://github.com/alikorogluts/weather-dashboard).** Its React interface and integrated Razor MVC page use the same ASP.NET Core weather service. See the new repository for setup, screenshots and verification.

This repository preserves the original standalone MVC implementation and commit history. No source files have been removed. The legacy project relies on the original external services and browser automation; use the combined application for current development.

ASP.NET Core MVC uygulaması, seçilen il ve ilçe için Meteoroloji Genel Müdürlüğünün tahmin sayfasını Selenium ile Chrome üzerinden açar. [HomeController](havadurumuson/Controllers/HomeController.cs) tarayıcı işlemlerini yürütür. Sonucu [Razor görünümleri](havadurumuson/Views) gösterir.

## Yerel çalıştırma

Proje .NET 10 hedefler. Uyumlu SDK ve ASP.NET Core çalışma zamanı, Google Chrome ve uyumlu bir ChromeDriver gerekir. İlk çalıştırmada sürücü indirmek için ağ erişimi gerekebilir.

```sh
dotnet restore havadurumuson.sln
dotnet run --project havadurumuson/havadurumuson.csproj
```

Terminaldeki adresi açıp bir il ve ilçe seç. Sonuç boşsa önce aynı konumu [MGM tahmin sayfasında](https://www.mgm.gov.tr/tahmin/il-ve-ilceler.aspx) kontrol et. Sayfa yapısı değiştiğinde Selenium seçicilerini güncellemek gerekebilir.

## Birleştirilmiş proje

[React ve .NET sürümü](https://github.com/alikorogluts/weather-dashboard) ayrı bir API ve Vite istemcisi kullanır.
