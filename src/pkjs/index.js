var Clay = require('@rebble/clay');
var clayConfig = require('./config.js');
var customClay = require('./modifications.js');
var THEMES = require('./themes.js');
// The page and its events are handled here (below), so themes can be turned into colours and
// settings kept per watch
var clay = new Clay(clayConfig, customClay, { autoHandleEvents: false });

// ---- Settings, themes and per-watch storage ----

var Pebble_platform = (function() {
    try { return ((Pebble.getActiveWatchInfo && Pebble.getActiveWatchInfo()) || {}).platform || 'basalt'; }
    catch (err) { return 'basalt'; }
});
var isBW = function() { return ['aplite', 'diorite', 'flint'].indexOf(Pebble_platform()) >= 0; };

// The watch's colour settings for each theme slot (night ones end in N)
var COLOUR_KEYS = {
    side: 'FrameColor1', hourbg: 'SideColor2', minbg: 'SideColor1', hour: 'HourColor', min: 'MinColor',
    steps: 'Text1Color', day: 'Text3Color', date: 'Text6Color', batt: 'Text8Color', temp: 'Text7Color', icons: 'Text9Color',
    sun: 'Text2Color', moon: 'Text4Color', wicon: 'Text5Color'
};
// Kept on the phone only, never sent to the watch
var PHONE_ONLY_KEYS = ['DayTheme', 'DayThemeBW', 'NightThemeSel', 'NightThemeSelBW', 'CustomColourMemory',
                       'LocationQuery', 'Lat', 'Long', 'APIKEY_User', 'WeatherProv', 'PreviewPlatformOverride'];
var THEME_KEYS = PHONE_ONLY_KEYS.slice(0, 4);
// The same for every watch: the most recent value, whichever watch it was set on
var SHARED_KEYS = ['APIKEY_User', 'WeatherProv', 'LocationQuery', 'Lat', 'Long', 'WeatherUnit'];
var WATCH_SETTINGS_PREFIX = 'phoenix-watch-settings:';

var findTheme = function(list, id) {
    for (var i = 0; i < list.length; i++) { if (list[i].id === id) return list[i]; }
    return null;
};

var readStoredSettings = function() {
    try { return JSON.parse(localStorage.getItem('clay-settings')) || {}; }
    catch (err) { return {}; }
};

// This watch: the phone's per-watch token if it gives one, otherwise the model
var watchId = function() {
    try {
        var token = Pebble.getWatchToken && Pebble.getWatchToken();
        if (token) return 'watch:' + token;
    } catch (err) {
        console.log("No watch token: " + err);
    }
    var info = (Pebble.getActiveWatchInfo && Pebble.getActiveWatchInfo()) || {};
    return 'model:' + (info.model || Pebble_platform());
};

var readWatchSettings = function() {
    try {
        var json = localStorage.getItem(WATCH_SETTINGS_PREFIX + watchId());
        return json ? JSON.parse(json) : null;
    } catch (err) {
        return null;
    }
};

// The settings for this watch: the last saved ones, with this watch's own values on top (shared
// settings always come from the last save). Settings saved before themes existed keep their
// colours: they open on Custom.
var settingsForThisWatch = function() {
    var settings = readStoredSettings();
    var own = readWatchSettings();
    if (own) {
        Object.keys(own).forEach(function(name) {
            if (SHARED_KEYS.indexOf(name) < 0) settings[name] = own[name];
        });
    } else {
        // A watch's first time: "My previous custom colours" start as this watch's own
        delete settings.CustomColourMemory;
    }
    // The Bluetooth and quiet time icons used to share the day colour: custom colours saved before
    // they had their own keep that look
    [['Text3Color', 'Text9Color'], ['Text3ColorN', 'Text9ColorN']].forEach(function(pair) {
        if (settings.hasOwnProperty(pair[0]) && !settings.hasOwnProperty(pair[1])) settings[pair[1]] = settings[pair[0]];
    });
    if (settings.CustomColourMemory) {
        try {
            var memory = JSON.parse(settings.CustomColourMemory) || {};
            ['day', 'night'].forEach(function(when) {
                var m = memory[when], n = when === 'night' ? 'N' : '';
                if (m && m.hasOwnProperty('Text3Color' + n) && !m.hasOwnProperty('Text9Color' + n)) m['Text9Color' + n] = m['Text3Color' + n];
            });
            settings.CustomColourMemory = JSON.stringify(memory);
        } catch (err) { /* left as it is */ }
    }
    var hasTheme = THEME_KEYS.some(function(k) { return settings.hasOwnProperty(k); });
    if (!hasTheme && settings.hasOwnProperty('HourColor')) {
        THEME_KEYS.forEach(function(k) { settings[k] = 'cu'; });
    }
    return settings;
};

// Remembers the settings just saved as this watch's own (minus the shared ones)
var saveWatchSettings = function(all) {
    var own = {};
    Object.keys(all).forEach(function(name) {
        if (SHARED_KEYS.indexOf(name) < 0) own[name] = all[name];
    });
    try {
        localStorage.setItem(WATCH_SETTINGS_PREFIX + watchId(), JSON.stringify(own));
    } catch (err) {
        console.log("Error saving this watch's settings: " + err);
    }
};

// The page only has the items for this watch, so settings for other kinds of watch (say the
// colour themes, saved on a black and white watch) would be lost: put back anything not on it
var keepSettingsNotOnPage = function(before, after) {
    Object.keys(before).forEach(function(name) {
        if (!after.hasOwnProperty(name)) after[name] = before[name];
    });
    return after;
};

// The colour settings a theme stands for (nothing for Custom: the pickers' own values are used)
var themeColours = function(settings, night) {
    var bw = isBW();
    var id = settings[night ? (bw ? 'NightThemeSelBW' : 'NightThemeSel') : (bw ? 'DayThemeBW' : 'DayTheme')];
    if (id === undefined) id = night ? (bw ? 'wh' : 'nr') : (bw ? 'bk' : 'cs');
    var theme = findTheme(bw ? THEMES.bw : THEMES.colour, id);
    if (!theme) return null;
    var out = {};
    Object.keys(COLOUR_KEYS).forEach(function(slot) {
        out[COLOUR_KEYS[slot] + (night ? 'N' : '')] = parseInt(theme[slot], 16);
    });
    return out;
};

Pebble.addEventListener('showConfiguration', function() {
    localStorage.setItem('clay-settings', JSON.stringify(settingsForThisWatch()));
    Pebble.openURL(clay.generateUrl());
});

Pebble.addEventListener('webviewclosed', function(e) {
    if (!e || !e.response) return;
    var before = settingsForThisWatch();
    var page = clay.getSettings(e.response, false);    // also stores them as 'clay-settings'
    var stored = keepSettingsNotOnPage(before, readStoredSettings());
    localStorage.setItem('clay-settings', JSON.stringify(stored));
    saveWatchSettings(stored);

    var out = {};
    Object.keys(page).forEach(function(k) {
        if (PHONE_ONLY_KEYS.indexOf(k) < 0) out[k] = page[k];
    });
    [false, true].forEach(function(night) {
        var colours = themeColours(stored, night);
        if (colours) Object.keys(colours).forEach(function(k) { out[k] = { value: colours[k] }; });
    });
    Pebble.sendAppMessage(Clay.prepareSettingsForAppMessage(out), function() {
        console.log('Sent settings to the watch');
        getinfo();
    }, function(err) {
        console.log('Failed to send settings: ' + JSON.stringify(err));
        getinfo();
    });
});

// --- SunCalc Library Functions (Essential for calculations) ---

// sun calculations are based on http://aa.quae.nl/en/reken/zonpositie.html formulas
var PI = Math.PI, sin = Math.sin, cos  = Math.cos, tan  = Math.tan,
    asin = Math.asin, atan = Math.atan2, acos = Math.acos, rad  = PI / 180;
var dayMs = 1000 * 60 * 60 * 24, J1970 = 2440588, J2000 = 2451545;

function toJulian(date) { return date.valueOf() / dayMs - 0.5 + J1970; }
function toDays(date) { return toJulian(date) - J2000; }
var e = rad * 23.4397; // obliquity of the Earth
function getRightAscension(l, b) { return atan(sin(l) * cos(e) - tan(b) * sin(e), cos(l)); }
function getDeclination(l, b) { return asin(sin(b) * cos(e) + cos(b) * sin(e) * sin(l)); }
function getSolarMeanAnomaly(d) { return rad * (357.5291 + 0.98560028 * d); }
function getEquationOfCenter(M) { return rad * (1.9148 * sin(M) + 0.02 * sin(2 * M) + 0.0003 * sin(3 * M)); }
function getEclipticLongitude(M, C) { var P = rad * 102.9372; return M + C + P + PI; }
function getSunCoords(d) {
    var M = getSolarMeanAnomaly(d), C = getEquationOfCenter(M), L = getEclipticLongitude(M, C);
    return { dec: getDeclination(L, 0), ra: getRightAscension(L, 0) };
}
var J0 = 0.0009;
function getJulianCycle(d, lw) { return Math.round(d - J0 - lw / (2 * PI)); }
function getApproxTransit(Ht, lw, n) { return J0 + (Ht + lw) / (2 * PI) + n; }
function getSolarTransitJ(ds, M, L) { return J2000 + ds + 0.0053 * sin(M) - 0.0069 * sin(2 * L); }
function getHourAngle(h, phi, d) { return acos((sin(h) - sin(phi) * sin(d)) / (cos(phi) * cos(d))); }
function getMoonCoords(d) {
    var L = rad * (218.316 + 13.176396 * d), M = rad * (134.963 + 13.064993 * d),
        F = rad * (93.272 + 13.229350 * d), l  = L + rad * 6.289 * sin(M),
        b  = rad * 5.128 * sin(F), dt = 385001 - 20905 * cos(M);
    return { ra: getRightAscension(l, b), dec: getDeclination(l, b), dist: dt };
}
var getMoonIllumination = function (date) {
    var d = toDays(date || new Date()), s = getSunCoords(d), m = getMoonCoords(d), sdist = 149598000,
        phi = acos(sin(s.dec) * sin(m.dec) + cos(s.dec) * cos(m.dec) * cos(s.ra - m.ra)),
        inc = atan(sdist * sin(phi), m.dist - sdist * cos(phi)),
        angle = atan(cos(s.dec) * sin(s.ra - m.ra), sin(s.dec) * cos(m.dec) - cos(s.dec) * sin(m.dec) * cos(s.ra - m.ra));
    return { fraction: (1 + cos(inc)) / 2, phase: 0.5 + 0.5 * inc * (angle < 0 ? -1 : 1) / Math.PI };
};
var times = [ [-0.83, 'sunrise', 'sunset'], [ -0.3, 'sunriseEnd', 'sunsetStart' ], [ -6, 'dawn', 'dusk' ],
              [ -12, 'nauticalDawn', 'nauticalDusk'], [ -18, 'nightEnd', 'night' ], [ 6, 'goldenHourEnd', 'goldenHour'  ] ];
var getTimes = function (date, lat, lng) {
    var lw  = rad * -lng, phi = rad * lat, d = toDays(date), n = getJulianCycle(d, lw), ds = getApproxTransit(0, lw, n),
        M = getSolarMeanAnomaly(ds), C = getEquationOfCenter(M), L = getEclipticLongitude(M, C), dec = getDeclination(L, 0),
        Jnoon = getSolarTransitJ(ds, M, L);
    function getSetJ(h) {
        var w = getHourAngle(h, phi, dec), a = getApproxTransit(w, lw, n);
        return getSolarTransitJ(a, M, L);
    }
    var result = { solarNoon: new Date((Jnoon + 0.5 - J1970) * dayMs), nadir: new Date((Jnoon - 0.5 + 0.5 - J1970) * dayMs) };
    for (var i = 0; i < times.length; i += 1) {
        var time = times[i], Jset = getSetJ(time[0] * rad), Jrise = Jnoon - (Jset - Jnoon);
        result[time[1]] = new Date((Jrise + 0.5 - J1970) * dayMs);
        result[time[2]] = new Date((Jset + 0.5 - J1970) * dayMs);
    }
    return result;
};
// --- End SunCalc Library Functions ---

// --- Data Mappings (matching API data to watchface weather icons) ---

var owm_iconToId = {
  '20011d':1, //thunderstorm with light rain
  '20011n':2, //thunderstorm with light rain
  '20111d':3, //thunderstorm with rain
  '20111n':4, //thunderstorm with rain
  '20211d':5, //thunderstorm with heavy rain
  '20211n':6, //thunderstorm with heavy rain
  '21011d':7, //light thunderstorm
  '21011n':8, //light thunderstorm
  '21111d':9, //thunderstorm
  '21111n':10, //thunderstorm
  '21211d':11, //heavy thunderstorm
  '21211n':12, //heavy thunderstorm
  '22111d':13, //ragged thunderstorm
  '22111n':14, //ragged thunderstorm
  '23011d':15, //thunderstorm with light drizzle
  '23011n':16, //thunderstorm with light drizzle
  '23111d':17, //thunderstorm with drizzle
  '23111n':18, //thunderstorm with drizzle
  '23211d':19, //thunderstorm with heavy drizzle
  '23211n':20, //thunderstorm with heavy drizzle
  '30009d':21, //light intensity drizzle
  '30009n':22, //light intensity drizzle
  '30109d':23, //drizzle
  '30109n':24, //drizzle
  '30209d':25, //heavy intensity drizzle
  '30209n':26, //heavy intensity drizzle
  '31009d':27, //light intensity drizzle rain
  '31009n':28, //light intensity drizzle rain
  '31109d':29, //drizzle rain
  '31109n':30, //drizzle rain
  '31209d':31, //heavy intensity drizzle rain
  '31209n':32, //heavy intensity drizzle rain
  '31309d':33, //shower rain and drizzle
  '31309n':34, //shower rain and drizzle
  '31409d':35, //heavy shower rain and drizzle
  '31409n':36, //heavy shower rain and drizzle
  '32109d':37, //shower drizzle
  '32109n':38, //shower drizzle
  '50010d':39, //light rain
  '50010n':40, //light rain
  '50110d':41, //moderate rain
  '50110n':42, //moderate rain
  '50210d':43, //heavy intensity rain
  '50210n':44, //heavy intensity rain
  '50310d':45, //very heavy rain
  '50310n':46, //very heavy rain
  '50410d':47, //extreme rain
  '50410n':48, //extreme rain
  '51113d':49, //freezing rain
  '51113n':50, //freezing rain
  '52009d':51, //light intensity shower rain
  '52009n':52, //light intensity shower rain
  '52109d':53, //shower rain
  '52109n':54, //shower rain
  '52209d':55, //heavy intensity shower rain
  '52209n':56, //heavy intensity shower rain
  '53109d':57, //ragged shower rain
  '53109n':58, //ragged shower rain
  '60013d':59, //light snow
  '60013n':60, //light snow
  '60113d':61, //Snow
  '60113n':62, //Snow
  '60213d':63, //Heavy snow
  '60213n':64, //Heavy snow
  '61113d':65, //Sleet
  '61113n':66, //Sleet
  '61213d':67, //Light shower sleet
  '61213n':68, //Light shower sleet
  '61313d':69, //Shower sleet
  '61313n':70, //Shower sleet
  '61513d':71, //Light rain and snow
  '61513n':72, //Light rain and snow
  '61613d':73, //Rain and snow
  '61613n':74, //Rain and snow
  '62013d':75, //Light shower snow
  '62013n':76, //Light shower snow
  '62113d':77, //Shower snow
  '62113n':78, //Shower snow
  '62213d':79, //Heavy shower snow
  '62213n':80, //Heavy shower snow
  '70150d':81, //mist
  '70150n':82, //mist
  '71150d':83, //Smoke
  '71150n':84, //Smoke
  '72150d':85, //Haze
  '72150n':86, //Haze
  '73150d':87, //sand/ dust whirls
  '73150n':88, //sand/ dust whirls
  '74150d':89, //fog
  '74150n':90, //fog
  '75150d':91, //sand
  '75150n':92, //sand
  '76150d':93, //dust
  '76150n':94, //dust
  '76250d':95, //volcanic ash
  '76250n':96, //volcanic ash
  '77150d':97, //squalls
  '77150n':98, //squalls
  '78150d':99, //tornado
  '78150n':100, //tornado
  '80001d':101, //clear sky
  '80001n':102, //clear sky
  '80102d':103, //few clouds: 11-25%
  '80102n':104, //few clouds: 11-25%
  '80203d':105, //scattered clouds: 25-50%
  '80203n':106, //scattered clouds: 25-50%
  '80304d':107, //broken clouds: 51-84%
  '80304n':108, //broken clouds: 51-84%
  '80404d':109, //overcast clouds: 85-100%
  '80404n':110, //overcast clouds: 85-100%
  '900':111, //tornado
  '901':112, //storm-showers
  '902':113, //hurricane
  '903':114, //snowflake-cold
  '904':115, //hot
  '905':116, //windy
  '906':117, //hail
  '957':118, //strong-wind
};

///changed from dark sky to open-meteo
var ds_iconToId = {
  //daytime
    '0,1': 101, //0 = clear sky ok
    '1,1': 103, //1 = Mainly Clear ok
    '2,1': 105, //2 = partly cloudy ok
    '3,1': 110, //3 = Overcast ok
    '55,1': 34, //55 = Drizzle dense
    '57,1': 34, //57 = Freezing drizzle dense
    '61,1': 34, //61 = Slight Rain
    '80,1': 34, //80 = Slight Rain showers
    '63,1': 46, //63 = Moderate Rain
    '81,1': 46, //81 = Moderate Rain showers
    '73,1': 114, //73 = Moderate Snow
    '75,1': 63, //75 = Heavy Snow
    '86,1': 79, //86 = Heavy Snow showers
    '95,1': 17, //95 = Slight or moderate thunderstorm
    '45,1': 90, //45 = Fog
    '48,1': 90, //48 = Depositing rime fog (freezing fog)
    '51,1': 37, //51 = Drizzle light
    '53,1': 24, //53 = Drizzle moderate
    '56,1': 24, //56 = Freezing drizzle light
    '65,1': 46, //65 = Heavy Rain
    '82,1': 58, //82 = Violent Rain showers
    '66,1': 67, //66 = Light Freezing rain (Sleet)
    '67,1': 66, //67 = Heavy Freezing rain   (sleet)
    '71,1': 77, //71 = Slight Snow
    '77,1': 117, //77 = Snow grains (hail?)
    '85,1': 77, //85 = Slight Snow showers
    '96,1': 20, //96 = Thunderstorm with slight hail
    '99,1': 20, //99 = Thunderstorn with heavy hail
    //night
    '0,0': 102, //0 = clear sky ok
    '1,0': 104, //1 = Mainly Clear ok
    '2,0': 106, //2 = partly cloudy ok
    '3,0': 110, //3 = Overcast ok
    '55,0': 34, //55 = Drizzle dense
    '57,0': 34, //57 = Freezing drizzle dense
    '61,0': 40, //61 = Slight Rain
    '80,0': 40, //80 = Slight Rain showers
    '63,0': 46, //63 = Moderate Rain
    '81,0': 46, //81 = Moderate Rain showers
    '73,0': 114, //73 = Moderate Snow
    '75,0': 63, //75 = Heavy Snow
    '86,0': 79, //86 = Heavy Snow showers
    '95,0': 2, //95 = Slight or moderate thunderstorm
    '45,0': 90, //45 = Fog
    '48,0': 90, //48 = Depositing rime fog (freezing fog)
    '51,0': 38, //51 = Drizzle light
    '53,0': 24, //53 = Drizzle moderate
    '56,0': 24, //56 = Freezing drizzle light
    '65,0': 46, //65 = Heavy Rain
    '82,0': 58, //82 = Violent Rain showers
    '66,0': 68, //66 = Light Freezing rain (Sleet)
    '67,0': 66, //67 = Heavy Freezing rain   (sleet)
    '71,0': 78, //71 = Slight Snow
    '77,0': 117, //77 = Snow grains (hail?)
    '85,0': 78, //85 = Slight Snow showers
    '96,0': 20, //96 = Thunderstorm with slight hail
    '99,0': 20, //99 = Thunderstorn with heavy hail
};


//--- Helper Functions ---
var xhrRequest = function (url, type, callback) {
  var xhr = new XMLHttpRequest();
  xhr.onload = function () { callback(this.responseText); };
  xhr.open(type, url);
  xhr.send();
};

function unitsToString(unit) { return unit ? 'F' : 'C'; }

function temptousewu(unit, tempf, tempc){ return unit=="F" ? tempf : tempc; }

function apikeytouse(APIUser, APIPMKEY){ return APIUser === "" ? APIPMKEY : APIUser; }

// Format time strings
function formatTime(date) {
  var hr = ('0' + date.getHours()).slice(-2);
  var min = ('0' + date.getMinutes()).slice(-2);
  var hr12 = parseInt(date.getHours());
  var hr12str = hr12 > 12 ? String(hr12 - 12) : String(hr12);
  return {
    int: date.getHours() * 100 + date.getMinutes(),
    str24h: hr + ":" + min,
    str12h: hr12str + ":" + min
  };
}

// --- Main Logic Functions ---

/**
 * Gets location and performs Sun/Moon calculations.
 */

function getAstroData(pos) {
    var settings = settingsForThisWatch();
    var lat, lon;
    var loc_source;
    if (settings.Lat && settings.Long) {
        lat = settings.Lat;
        lon = settings.Long;
        loc_source = "manual";
    } else if (pos) {
        lat = pos.coords.latitude;
        lon = pos.coords.longitude;
        localStorage.setItem('lat', lat);
		localStorage.setItem('lon', lon);
        loc_source = "GPS";
    } else {
        lat = localStorage.getItem('lat'); 
        lon = localStorage.getItem('lon');
        loc_source = "Last known";
    }

    if (!lat || !lon) return null;

    var d = new Date();
    var sunTimes = getTimes(d, lat, lon);
    var sunrise = formatTime(sunTimes.sunrise);
    var sunset = formatTime(sunTimes.sunset);
    var moonmetrics = getMoonIllumination(d);
    var moonphase = Math.round(moonmetrics.phase * 28);

    var dictionary = {
      "HourSunrise": sunrise.int,
      "HourSunset": sunset.int,
      "WEATHER_SUNSET_KEY": sunset.str24h,
      "WEATHER_SUNRISE_KEY": sunrise.str24h,
      "WEATHER_SUNSET_KEY_12H": sunset.str12h,
      "WEATHER_SUNRISE_KEY_12H": sunrise.str12h,
      "MoonPhase": moonphase,
    };

    console.log(loc_source);
    console.log(d);
    console.log(lat);
    console.log(lon);
    console.log(sunrise.str24h);
    console.log(sunset.str24h);
    console.log(sunrise.int);
    console.log(sunset.int);

    // Pebble.sendAppMessage(dictionary,function(e) {console.log("Suncalc stuff sent to Pebble successfully!"); console.log(loc_source);},
    //                                  function(e) {console.log("Error sending suncalc stuff to Pebble!");}
    //                                 );
    return { lat: lat, lon: lon, dictionary: dictionary }; 
}

/**
 * Fetches and processes weather data for a given provider.
 */
function fetchWeatherData(pos) {
    var settings = settingsForThisWatch();
    
    var astroData = getAstroData(pos);
    if (!astroData) return;

    var lat = astroData.lat;
    var lon = astroData.lon;
    
    var weatherprov = settings.WeatherProv;
    var WeatherOn = settings.WeatherOn;
    var ForecastWeatherOn = settings.ForecastWeatherOn;
    var SunsetOn = settings.SunsetOn;

    if (!WeatherOn && !ForecastWeatherOn && !SunsetOn) {
        console.log("Weather and suncalc disabled. Sending no data.");
        return; // Exit here
    }

    if (!WeatherOn && !ForecastWeatherOn && SunsetOn) {
        console.log("Weather disabled. Sending Suncalc data only.");
        Pebble.sendAppMessage(astroData.dictionary,
            function() { console.log("Suncalc data sent successfully!"); },
            function() { console.log("Error sending Suncalc data!"); }
        );
        return; // Exit here
    }

    var units = unitsToString(settings.WeatherUnit);
    var url, parseFunc;

    if (weatherprov === 'ds') { // Open-Meteo
        url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon +
            "&models=best_match&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_hours,precipitation_probability_mean&current=temperature_2m,precipitation,weather_code,is_day&forecast_days=1&timeformat=unixtime";
        parseFunc = function(json) {
            var tempf = Math.round((json.current.temperature_2m * 9/5) + 32);
            var tempc = Math.round(json.current.temperature_2m);
            var temp = String(temptousewu(units, tempf, tempc)) + '\xB0';
            var icon_now = ds_iconToId[String(json.current.weather_code) + ',' + String(json.current.is_day)];
            var forecast_icon = ds_iconToId[String(json.daily.weather_code[0]) + ',1'];
            var forecast_high_tempf = Math.round((json.daily.temperature_2m_max[0] * 9/5) + 32);
            var forecast_low_tempf = Math.round((json.daily.temperature_2m_min[0] * 9/5) + 32);
            var forecast_high_tempc = Math.round(json.daily.temperature_2m_max[0]);
            var forecast_low_tempc = Math.round(json.daily.temperature_2m_min[0]);
            var high = String(temptousewu(units, forecast_high_tempf, forecast_high_tempc));
            var low = String(temptousewu(units, forecast_low_tempf, forecast_low_tempc));
            var highlow = high + '|' + low;
            var aux_time = new Date(json.current.time * 1000);
            var weather_time = aux_time.getHours() * 100 + aux_time.getMinutes();

            console.log(weatherprov);
            console.log(weather_time);
            console.log(temp);
            console.log(icon_now);
            console.log(highlow);
            console.log(forecast_icon);         

            return {
                "WeatherTemp": temp, 
                "IconNow": icon_now,
                "Weathertime": weather_time,
                "IconFore": forecast_icon, 
                "TempFore": highlow
            };
        };

    } else if (weatherprov === 'owm') { // OpenWeatherMap
        var keyAPIowm = localStorage.getItem('owmKey');
        var endapikey = apikeytouse(settings.APIKEY_User, keyAPIowm);
        url = "http://api.openweathermap.org/data/3.0/onecall?lat=" + lat + "&lon=" + lon +
            '&appid=' + endapikey + "&exclude=minutely,hourly,alerts";// + '&lang=' + langtouse;
        parseFunc = function(json) {
            var tempf = Math.round((json.current.temp * 1.8) - 459.67);
            var tempc = Math.round(json.current.temp - 273.15);
            var temp = String(temptousewu(units, tempf, tempc)) + '\xB0';
            var id_owm = parseInt(json.current.weather[0].id);
            var icon_code = json.current.weather[0].icon;
            // OWM codes greater than 899 are extreme (9XX). Others use id+icon code.
            var icon_now = id_owm > 899 ? owm_iconToId[String(id_owm)] : owm_iconToId[String(id_owm) + icon_code];
            var forecast_id_owm = parseInt(json.daily[0].weather[0].id);
            var forecast_icon_code = json.daily[0].weather[0].icon;
            var forecast_icon = forecast_id_owm > 899 ? owm_iconToId[String(forecast_id_owm)] : owm_iconToId[String(forecast_id_owm) + forecast_icon_code];
            var forecast_high_tempf = Math.round((json.daily[0].temp.max * 1.8) - 459.67);
            var forecast_low_tempf = Math.round((json.daily[0].temp.min * 1.8) - 459.67);
            var forecast_high_tempc = Math.round(json.daily[0].temp.max - 273.15);
            var forecast_low_tempc = Math.round(json.daily[0].temp.min - 273.15);
            var high = String(temptousewu(units, forecast_high_tempf, forecast_high_tempc));
            var low = String(temptousewu(units, forecast_low_tempf, forecast_low_tempc));
            var highlow = high + '|' + low;
            var aux_time = new Date(json.current.dt * 1000);
            var weather_time = aux_time.getHours() * 100 + aux_time.getMinutes();

            console.log(weatherprov);
            console.log(weather_time);
            console.log(temp);
            console.log(icon_now);
            console.log(highlow);
            console.log(forecast_icon);          
            

            return {
                "WeatherTemp": temp, 
                "IconNow": icon_now,
                "Weathertime": weather_time,
                "IconFore": forecast_icon, 
                "TempFore": highlow
            };

        };

    } else {
        return;
    }

    xhrRequest(encodeURI(url), 'GET', function(responseText) {
        try {
            var json = JSON.parse(responseText);
            var weatherDict = parseFunc(json);
            var finalDictionary = {};
            var dictsToMerge = [astroData.dictionary, weatherDict];
            var i, key, source;
            for (i = 0; i < dictsToMerge.length; i++) {
                source = dictsToMerge[i];
                for (key in source) {
                    // Check to ensure the property belongs to the object (not inherited)
                    if (Object.prototype.hasOwnProperty.call(source, key)) { 
                        finalDictionary[key] = source[key];
                    }
                }
            }
            
            Pebble.sendAppMessage(finalDictionary,
                function() { console.log("Weather sent successfully!"); },
                function() { console.log("Error sending weather info!"); }
            );
        } catch (e) {
            console.log("Error parsing weather response: " + e);
        }
    });

}

function locationError(err) {
  console.log("Error requesting geolocation!");
  Pebble.sendAppMessage({ "NameLocation": "" },
                        function() {},
                        function() { console.log("Null key error sending to Pebble!"); }
                       );
}

function getinfo() {
    var settings = settingsForThisWatch();
    var manualLat = settings.Lat;
    var manualLong = settings.Long;

    if (!settings.WeatherOn && !settings.ForecastWeatherOn && !settings.SunsetOn) {
      return; // nothing shown needs a location or weather
    }

    if (manualLat && manualLong) {
      //getAstroData(null); // Use manual location for Sun/Moon
      fetchWeatherData(null); // Use manual location for weather
    } else {
        navigator.geolocation.getCurrentPosition(
            function(pos) {
               // getAstroData(pos);
                fetchWeatherData(pos);
            },
            locationError,
            // Network position, reused for up to 15 minutes: plenty for weather and sunrise/sunset,
            // and far easier on the phone's battery than a fresh GPS fix each time
            { enableHighAccuracy: false, timeout: 30000, maximumAge: 15 * 60 * 1000 }
        );
    }
}

// Listeners
Pebble.addEventListener('ready', function() {
    console.log("Starting Watchface!");
    getinfo();
});

Pebble.addEventListener('appmessage', function() {
    console.log("Requesting geoposition!");
    getinfo();
});


