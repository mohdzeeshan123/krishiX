// Minimal interactivity for preview and language selection
(function () {
  const languageSelect = document.getElementById('language');
  const fileInput = document.getElementById('file-input');
  const uploader = document.getElementById('uploader');
  const preview = document.getElementById('preview');
  const previewImg = document.getElementById('preview-img');
  const filename = document.getElementById('filename');
  const yearEl = document.getElementById('year');

  // Weather elements
  const locationInput = document.getElementById('location-input');
  const searchLocationBtn = document.getElementById('search-location');
  const detectLocationBtn = document.getElementById('detect-location');
  const weatherDisplay = document.getElementById('weather-display');
  const weatherLoading = document.getElementById('weather-loading');
  const weatherError = document.getElementById('weather-error');
  const weatherIcon = document.getElementById('weather-icon');
  const weatherTemp = document.getElementById('weather-temp');
  const weatherDesc = document.getElementById('weather-desc');
  const weatherLocation = document.getElementById('weather-location');
  const weatherHumidity = document.getElementById('weather-humidity');
  const weatherWind = document.getElementById('weather-wind');

  // OpenWeatherMap API configuration
  const WEATHER_API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your OpenWeatherMap API key
  const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather';

  // Footer year
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Language selector: swap page lang and demonstrate simulated text change
  const strings = {
    en: {
      title: 'Smart Crop Advisory System',
      subtitle: 'Upload a crop image to get instant health insights and tailored advice.',
      uploadTitle: 'Upload Crop Image',
      uploadDesc: 'Supported formats: JPG, PNG. Max size 10MB.',
      infoTitle: 'Crop Information & Advice',
      recs: 'Recommendations'
    },
    hi: {
      title: 'स्मार्ट फसल सलाह प्रणाली',
      subtitle: 'तुरंत स्वास्थ्य जानकारी व सलाह के लिए फसल की छवि अपलोड करें।',
      uploadTitle: 'फसल छवि अपलोड करें',
      uploadDesc: 'समर्थित: JPG, PNG. अधिकतम 10MB।',
      infoTitle: 'फसल जानकारी और सलाह',
      recs: 'सिफ़ारिशें'
    },
    ur: {
      title: 'اسمارٹ کراپ ایڈوائزری سسٹم',
      subtitle: 'فصل کی تصویر اپ لوڈ کریں اور فوری مشورہ پائیں۔',
      uploadTitle: 'فصل کی تصویر اپ لوڈ کریں',
      uploadDesc: 'مدد یافتہ: JPG, PNG۔ زیادہ سے زیادہ 10MB۔',
      infoTitle: 'فصل کی معلومات اور مشورہ',
      recs: 'سفارشات'
    },
    bn: {
      title: 'স্মার্ট ফসল পরামর্শ ব্যবস্থা',
      subtitle: 'তাৎক্ষণিক পরামর্শের জন্য ফসলের ছবি আপলোড করুন।',
      uploadTitle: 'ফসলের ছবি আপলোড করুন',
      uploadDesc: 'সমর্থিত: JPG, PNG। সর্বোচ্চ 10MB।',
      infoTitle: 'ফসল তথ্য ও পরামর্শ',
      recs: 'প্রস্তাবনা'
    },
    te: {
      title: 'స్మార్ట్ క్రాప్ సలహా వ్యవస్థ',
      subtitle: 'తక్షణ సలహా కోసం పంట చిత్రాన్ని అప్‌లోడ్ చేయండి.',
      uploadTitle: 'పంట చిత్రం అప్‌లోడ్ చేయండి',
      uploadDesc: 'మద్దతు: JPG, PNG. గరిష్టం 10MB.',
      infoTitle: 'పంట సమాచారం & సలహా',
      recs: 'సిఫారసులు'
    }
  };

  function applyLanguage(lang) {
    const dict = strings[lang] || strings.en;
    document.documentElement.lang = lang;
    const $ = (sel) => document.querySelector(sel);
    const setText = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
    setText('.title', dict.title);
    setText('.subtitle', dict.subtitle);
    setText('#upload-card .card-title', dict.uploadTitle);
    setText('#upload-card .card-desc', dict.uploadDesc);
    setText('#advice-card .card-title', dict.infoTitle);
    setText('#advice-card .card-subtitle', dict.recs);
  }

  if (languageSelect) {
    languageSelect.addEventListener('change', () => applyLanguage(languageSelect.value));
  }

  // Drag and drop behavior
  function preventDefaults(e) { e.preventDefault(); e.stopPropagation(); }
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    uploader.addEventListener(eventName, preventDefaults, false);
  });
  ['dragenter', 'dragover'].forEach(eventName => {
    uploader.addEventListener(eventName, () => uploader.classList.add('dragover'));
  });
  ['dragleave', 'drop'].forEach(eventName => {
    uploader.addEventListener(eventName, () => uploader.classList.remove('dragover'));
  });
  uploader.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt?.files;
    if (files && files[0]) handleFile(files[0]);
  });

  fileInput.addEventListener('change', () => {
    const file = fileInput.files && fileInput.files[0];
    if (file) handleFile(file);
  });

  function handleFile(file) {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      previewImg.src = String(reader.result);
      preview.style.display = 'block';
      filename.textContent = file.name;
      // Simulate demo inference output
      simulateAdvice();
    };
    reader.readAsDataURL(file);
  }

  function simulateAdvice() {
    const cropEl = document.getElementById('detected-crop');
    const healthEl = document.getElementById('health-status');
    const confEl = document.getElementById('confidence');
    const list = document.getElementById('recommendation-list');
    if (!cropEl || !healthEl || !confEl || !list) return;

    const demo = [
      {
        crop: 'Tomato', status: 'Likely healthy', confidence: '0.92', tips: [
          'Maintain consistent soil moisture; avoid waterlogging.',
          'Inspect underside of leaves for early pest signs.',
          'Apply balanced NPK fertilizer at recommended rate.'
        ]
      },
      {
        crop: 'Wheat', status: 'Mild stress detected', confidence: '0.84', tips: [
          'Check for yellowing; consider nitrogen top-dressing.',
          'Assess irrigation schedule; ensure even coverage.',
          'Scout for rust and treat if lesions appear.'
        ]
      },
      {
        crop: 'Rice', status: 'Possible leaf blight', confidence: '0.78', tips: [
          'Improve field drainage to reduce humidity.',
          'Consider copper-based fungicide as per label.',
          'Remove heavily infected leaves to reduce spread.'
        ]
      }
    ];

    const pick = demo[Math.floor(Math.random() * demo.length)];
    cropEl.textContent = pick.crop;
    healthEl.textContent = pick.status;
    confEl.textContent = pick.confidence;
    list.innerHTML = '';
    pick.tips.forEach(t => {
      const li = document.createElement('li');
      li.textContent = t;
      list.appendChild(li);
    });
  }

  // Weather functionality
  function showLoading() {
    weatherDisplay.style.display = 'none';
    weatherError.style.display = 'none';
    weatherLoading.style.display = 'block';
  }

  function showError() {
    weatherDisplay.style.display = 'none';
    weatherLoading.style.display = 'none';
    weatherError.style.display = 'block';
  }

  function showWeather() {
    weatherLoading.style.display = 'none';
    weatherError.style.display = 'none';
    weatherDisplay.style.display = 'flex';
  }

  function getWeatherIcon(weatherCode) {
    const iconMap = {
      '01d': '☀️', '01n': '🌙',
      '02d': '⛅', '02n': '☁️',
      '03d': '☁️', '03n': '☁️',
      '04d': '☁️', '04n': '☁️',
      '09d': '🌧️', '09n': '🌧️',
      '10d': '🌦️', '10n': '🌧️',
      '11d': '⛈️', '11n': '⛈️',
      '13d': '❄️', '13n': '❄️',
      '50d': '🌫️', '50n': '🌫️'
    };
    return iconMap[weatherCode] || '🌤️';
  }

  async function fetchWeatherData(location) {
    if (WEATHER_API_KEY === 'YOUR_API_KEY_HERE') {
      console.warn('Please add your OpenWeatherMap API key to app.js');
      showError();
      return;
    }

    try {
      showLoading();
      
      const params = new URLSearchParams({
        q: location,
        appid: WEATHER_API_KEY,
        units: 'metric'
      });

      const response = await fetch(`${WEATHER_API_URL}?${params}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      displayWeatherData(data);
    } catch (error) {
      console.error('Weather fetch error:', error);
      showError();
    }
  }

  function displayWeatherData(data) {
    const temp = Math.round(data.main.temp);
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    const description = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    const cityName = data.name;
    const country = data.sys.country;

    weatherIcon.textContent = getWeatherIcon(iconCode);
    weatherTemp.textContent = `${temp}°C`;
    weatherDesc.textContent = description;
    weatherLocation.textContent = `${cityName}, ${country}`;
    weatherHumidity.textContent = `${humidity}%`;
    weatherWind.textContent = `${windSpeed} m/s`;

    showWeather();
  }

  // Location detection
  function getCurrentLocation() {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by this browser.');
      return;
    }

    showLoading();
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        if (WEATHER_API_KEY === 'YOUR_API_KEY_HERE') {
          console.warn('Please add your OpenWeatherMap API key to app.js');
          showError();
          return;
        }

        try {
          const params = new URLSearchParams({
            lat: latitude,
            lon: longitude,
            appid: WEATHER_API_KEY,
            units: 'metric'
          });

          const response = await fetch(`${WEATHER_API_URL}?${params}`);
          
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();
          displayWeatherData(data);
        } catch (error) {
          console.error('Weather fetch error:', error);
          showError();
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        showError();
      }
    );
  }

  // Event listeners
  if (searchLocationBtn) {
    searchLocationBtn.addEventListener('click', () => {
      const location = locationInput.value.trim();
      if (location) {
        fetchWeatherData(location);
      }
    });
  }

  if (detectLocationBtn) {
    detectLocationBtn.addEventListener('click', getCurrentLocation);
  }

  if (locationInput) {
    locationInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const location = locationInput.value.trim();
        if (location) {
          fetchWeatherData(location);
        }
      }
    });
  }

  // Initialize language strings
  applyLanguage(languageSelect?.value || 'en');
})();


