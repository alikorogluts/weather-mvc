# Weather MVC — Original Project Archive

> **The maintained combined application is now [Weather Dashboard](https://github.com/alikorogluts/weather-dashboard).** Its React interface and integrated Razor MVC page use the same ASP.NET Core weather service. See the new repository for setup, screenshots, and verification.

This repository preserves the original standalone MVC implementation and commit history. No source files have been removed. The legacy project relies on the original external services and browser automation; use the combined application for current development.

## Overview

The ASP.NET Core MVC application uses Selenium and Google Chrome to open the Turkish State Meteorological Service's forecast page for a selected province and district. The [HomeController](havadurumuson/Controllers/HomeController.cs) coordinates browser automation, while the [Razor views](havadurumuson/Views) present the results.

## Getting started

The project targets .NET 10. It requires a compatible SDK and ASP.NET Core runtime, Google Chrome, and a compatible ChromeDriver. Network access may be required to download the driver during the first run.

From the repository root:

```sh
dotnet restore havadurumuson.sln
dotnet run --project havadurumuson/havadurumuson.csproj
```

Open the address displayed in the terminal and select a province and district. If the result is empty, first check the same location on the [official MGM forecast page](https://www.mgm.gov.tr/tahmin/il-ve-ilceler.aspx). Changes to the external page structure may require updates to the Selenium selectors.

## Combined project

The maintained [React and .NET application](https://github.com/alikorogluts/weather-dashboard) uses a dedicated API and Vite client. It combines the original MVC experience with the newer dashboard. This archived repository remains available as a reference to the original project and its development history.
