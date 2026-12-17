using havadurumuson.Models;
using Microsoft.AspNetCore.Mvc;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using OpenQA.Selenium.Support.UI;
using SeleniumExtras.WaitHelpers;

namespace havadurumuson.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;

        public HomeController(ILogger<HomeController> logger)
        {
            _logger = logger;
        }

        // GET: /Home/
        public IActionResult Index()
        {
            return View(); // İlk başta boş sayfa yüklensin
        }



        // Hava durumu bilgisini alacak metod
        private string GetWeather(string city, string county)
        {
            string url = $"https://www.mgm.gov.tr/tahmin/il-ve-ilceler.aspx?il={Uri.EscapeDataString(city)}&ilce={Uri.EscapeDataString(county)}";

            // Selenium tarayıcı ayarları
            ChromeOptions options = new ChromeOptions();
            options.AddArgument("--headless"); // Arka planda çalıştır
            options.AddArgument("--disable-gpu"); // GPU kullanımını devre dışı bırak

            using (IWebDriver driver = new ChromeDriver(options))
            {
                try
                {
                    driver.Navigate().GoToUrl(url);

                    // Sayfanın yüklenmesini bekle
                    WebDriverWait wait = new WebDriverWait(driver, TimeSpan.FromSeconds(10));
                    wait.Until(driver => ((IJavaScriptExecutor)driver).ExecuteScript("return document.readyState").Equals("complete"));

                    Console.WriteLine($"Şehir: {city} - İlçe: {county}");

                    // XPath kullanarak hava durumu bilgilerini al
                    var weatherConditionElement = wait.Until(ExpectedConditions.ElementExists(By.XPath("//*[contains(@ng-bind, 'sondurum[0].hadiseAdi')]")));
                    var temperatureElement = driver.FindElement(By.XPath("//*[contains(@ng-bind, 'sondurum[0].sicaklik | comma')]"));

                    string weatherCondition = "Hadise: " + weatherConditionElement.Text;
                    string temperature = "Sıcaklık: " + temperatureElement.Text + "°C";
                    Console.WriteLine(weatherCondition + temperature);

                    return $"{weatherCondition}, {temperature}";
                }
                catch (NoSuchElementException)
                {
                    return "Hata: Hava durumu bilgisi bulunamadı.";
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Hata: {ex.Message}");
                    return "Tahmin bilgisine şu anda ulaşılamıyor.";
                }
            }
        }


        // SaveLocation API'si

        [HttpPost]
        public IActionResult SaveLocation([FromBody] LocationModel location)
        {
            if (!string.IsNullOrWhiteSpace(location?.City) && !string.IsNullOrWhiteSpace(location.County))
            {
                // Hava durumu bilgisini almak için GetWeather fonksiyonunu çağırıyoruz
                string weatherInfo = GetWeather(location.City, location.County);

                // Şehir ve ilçeyi yazdırıyoruz
                Console.WriteLine($"Şehir: {location.City}, İlçe: {location.County}");

                // Hava durumu bilgisini de ekliyoruz
                return Json(new
                {
                    success = true,
                    city = location.City,
                    county = location.County,
                    weather = weatherInfo
                });
            }

            return Json(new { success = false });
        }

    }
}
