// OpenWeatherMap API anahtarınızı buraya girin.
const WEATHER_API_KEY = '';

// Google Maps API Key - Gerektiği takdirde backend tarafında kullanın.
const GOOGLE_MAPS_API_KEY = '';

function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(successCallback, errorCallback);
    } else {
        alert("Tarayıcınız konum özelliğini desteklemiyor.");
    }
}

function successCallback(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
   

    // Google Maps Geocoding API kullanımı
    fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAPS_API_KEY}`)
        .then(response => response.json())
        .then(data => {
            if (data.status === "OK") {
                const components = data.results[0].address_components;

                // Şehir ve ilçeyi doğru şekilde almak için address_components üzerinden geçiş yapıyoruz
                const cityComponent = components.find(component => component.types.includes("locality"));
                const countyComponent = components.find(component => component.types.includes("administrative_area_level_2"));
                const stateComponent = components.find(component => component.types.includes("administrative_area_level_1"));

                const city = cityComponent ? cityComponent.long_name : (stateComponent ? stateComponent.long_name : "Şehir bulunamadı");
                let county = countyComponent ? countyComponent.long_name : "İlçe bulunamadı"; // `let` kullanarak değeri değiştirebilirsiniz

                // Şehir ve ilçeyi birleştiriyoruz ve tekrarı kontrol ediyoruz
                let combinedLocation = city + " " + county;

                // Eğer city, county içinde tekrar ediyorsa, county'yi düzeltelim
                if (combinedLocation.includes(city + " " + city)) {
                    county = county.replace(city, '').trim();
                }

















                // Ekranda şehir ve ilçeyi göster
                document.getElementById("cityName").textContent = `${city} ${county}`;
                updateMap(city, county);

                // Backend'e gönder
                fetch('/Home/SaveLocation', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        city: city,
                        county: county
                    })
                })
                    .then(response => response.json())
                    .then(data => {
                        // Gelen veriyi kontrol et ve hava durumu bilgisini ekranda göster
                        if (data.success) {
                            console.log(`Hava Durumu: ${data.weather}`);
                            document.getElementById("weather").textContent = data.weather; // Hava durumu bilgisini ekranda göster








                            const API_KEY = ''; // Buraya kendi API anahtarınızı ekleyin

                            // API URL'si
                            const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

                            // Konum ve hava durumu elemanlarını almak
                            

                            // JSON verisi
                            const requestData = {
                                contents: [{
                                    parts: [{
                                        text: `Merhaba, ${city} ${county} da oturuyorum ve şu an burada hava ${data.weather} seyrediyor. Bize nelere dikkat etmemiz gerektiğini ve dışarı çıkacak veya çıkmak üzere olan kişilerin neler yapması gerektiğini anlatır mısınız?`
                                    }]
                                }]
                            };

                            // API'ye POST isteği gönderme
                            fetch(url, {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json', // JSON formatında veri gönderiyoruz
                                },
                                body: JSON.stringify(requestData) // JSON verisini string'e çeviriyoruz
                            })
                                .then(response => response.json()) // JSON yanıtını alıyoruz
                                .then(data => {
                                    const weatherMessage = data.candidates[0].content.parts[0].text;
                                    document.getElementById("aiRecommendation").textContent = weatherMessage;
                                    console.log('Yanıt verisi:', data); // API'den gelen yanıtı konsola yazdırıyoruz
                                })
                                .catch(error => {
                                    console.error('Hata:', error); // Hata durumunda hata mesajını yazdırıyoruz
                                });











































                        } else {
                            console.error("Veri kaydedilemedi");
                        }
                    })
                    .catch(error => {
                        console.error("Hata:", error);
                    });
            } else {
                console.error("Google API Hatası:", data.status);
                alert("Konum bilgisi alınamadı.");
            }
        })
        .catch(error => {
            console.error("Google API Hatası:", error);
            alert("Konum bilgisi alınamadı.");
        });

    // Konum verileri ile hava durumu verisini al
    getWeatherData(latitude, longitude);
}

function errorCallback(error) {
    console.error("Konum alınamadı:", error);
    alert("Konum bilginizi alamadık. Lütfen izin verin.");
}

function updateMap(city, county) {
    const mapIframe = document.getElementById("dynamic-map");
    const locationQuery = `${city},${county}`.replace(/ /g, "+"); // Boşlukları "+" ile değiştir
    const googleMapUrl = `https://www.google.com/maps/embed/v1/place?key=${GOOGLE_MAPS_API_KEY}&q=${locationQuery}`;

    // Dinamik olarak iframe src'sini güncelle
    mapIframe.src = googleMapUrl;

    // Şehir ve ilçeyi konsola yazdır (isteğe bağlı)
    console.log(`Güncellenen Harita: ${city}, ${county}`);
}

async function getWeatherData(lat, lon) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${WEATHER_API_KEY}`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    updateUI(data);
    updateHourlyChart(data);
    updateFiveDayChart(data);
}

function updateUI(data) {
    const city = data.city.name;
    const currentWeather = data.list[0];
    const description = currentWeather.weather[0].description;
    const temperature = currentWeather.main.temp;

    document.getElementById('location').textContent = `Konum: ${city}`;
    document.getElementById('current-weather').textContent = `Anlık Hava: ${description}, ${temperature}°C`;


    document.getElementById('location1').textContent = ` Anlık Hava: ${description} ${temperature}°C`;
    



    const labels = [];
    const temps = [];
    data.list.forEach((item, index) => {
        if (index % 8 === 0) { // 3 saatte bir veriyi al
            labels.push(new Date(item.dt_txt).toLocaleDateString('tr-TR'));
            temps.push(item.main.temp);
        }
    });

    renderChart(labels, temps);
}

function renderChart(labels, temps) {
    const ctx = document.getElementById('forecastChart').getContext('2d');

    // Eğer mevcut bir grafik varsa, önceki grafiği yok et
    if (window.chart) {
        window.chart.destroy();
    }

    // Yeni grafiği oluştur
    window.chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: '5 Günlük Tahmin (°C)',
                data: temps,
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
                fill: true,
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });
}



function updateHourlyChart(data) {
    const labels = [];
    const temperatures = [];
    const windSpeeds = [];
    const humidity = [];

    data.list.slice(0, 8).forEach((hourlyData) => {
        const time = new Date(hourlyData.dt * 1000).toLocaleTimeString();
        labels.push(time);
        temperatures.push(hourlyData.main.temp);
        windSpeeds.push(hourlyData.wind.speed * 3.6); // m/s to km/h
        humidity.push(hourlyData.main.humidity);
    });

    const ctx = document.getElementById('hourlyChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Sıcaklık (°C)',
                data: temperatures,
                borderColor: 'rgba(255, 99, 132, 1)',
                fill: false,
                tension: 0.1
            },
            {
                label: 'Rüzgar Hızı (km/h)',
                data: windSpeeds,
                borderColor: 'rgba(54, 162, 235, 1)',
                fill: false,
                tension: 0.1
            },
            {
                label: 'Nem (%)',
                data: humidity,
                borderColor: 'rgba(75, 192, 192, 1)',
                fill: false,
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function updateFiveDayChart(data) {
    const labels = [];
    const temperatures = [];
    const windSpeeds = [];
    const humidity = [];

    data.list.filter((forecast, index) => index % 8 === 0).forEach((dailyData) => {
        const date = new Date(dailyData.dt * 1000).toLocaleDateString();
        labels.push(date);
        temperatures.push(dailyData.main.temp);
        windSpeeds.push(dailyData.wind.speed * 3.6); // m/s to km/h
        humidity.push(dailyData.main.humidity);
    });

    const ctx = document.getElementById('fiveDayChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Sıcaklık (°C)',
                data: temperatures,
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1
            },
            {
                label: 'Rüzgar Hızı (km/h)',
                data: windSpeeds,
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            },
            {
                label: 'Nem (%)',
                data: humidity,
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}




// Sayfa yüklenince kullanıcı konumunu al
getUserLocation();
