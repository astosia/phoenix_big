// Clay config: https://github.com/pebble/clay
// One section per settings tab (its first heading has the TAB_ id), see modifications.js
module.exports = [
  {
    "type": "heading",
    "defaultValue": "phoenix big"
  },
  {
    "type": "select",
    "messageKey": "PreviewPlatformOverride",
    "label": "Preview watch model",
    "description": "Only changes the preview below, if it shows the wrong watch.",
    "defaultValue": "auto",
    "options": [
      {
        "label": "Auto-detect",
        "value": "auto"
      },
      {
        "label": "Pebble / Pebble Steel",
        "value": "aplite"
      },
      {
        "label": "Pebble Time / Time Steel",
        "value": "basalt"
      },
      {
        "label": "Pebble Time Round",
        "value": "chalk"
      },
      {
        "label": "Pebble 2 HR / SE",
        "value": "diorite"
      },
      {
        "label": "Pebble Time 2",
        "value": "emery"
      },
      {
        "label": "Pebble 2 Duo",
        "value": "flint"
      },
      {
        "label": "Pebble Round 2",
        "value": "gabbro"
      }
    ]
  },
  {
    "type": "text",
    "id": "WATCH_PREVIEW",
    "defaultValue": ""
  },
  {
    "type": "section",
    "items": [
      {
        "type": "heading",
        "id": "TAB_TIME",
        "defaultValue": "Time"
      },
      {
        "type": "toggle",
        "messageKey": "HealthOff",
        "label": "Switch off Steps",
        "defaultValue": true,
        "capabilities": [
          "HEALTH"
        ]
      },
      {
        "type": "toggle",
        "messageKey": "AddZero12h",
        "label": "Add leading zero to 12h time",
        "defaultValue": false
      },
      {
        "type": "toggle",
        "messageKey": "RemoveZero24h",
        "label": "Remove leading zero from 24h time",
        "defaultValue": false
      },
      {
        "type": "select",
        "messageKey": "DateLanguage",
        "label": "Day language",
        "defaultValue": "auto",
        "options": [
          { "label": "Automatic (match watch)", "value": "auto" },
          { "label": "English", "value": "en" },
          { "label": "Español", "value": "es" },
          { "label": "Français", "value": "fr" },
          { "label": "Deutsch", "value": "de" },
          { "label": "Italiano", "value": "it" },
          { "label": "Português", "value": "pt" },
          { "label": "Svenska", "value": "sv" },
          { "label": "Dansk", "value": "da" },
          { "label": "Norsk", "value": "no" },
          { "label": "Suomi", "value": "fi" },
          { "label": "Nederlands", "value": "nl" }
        ]
      }
    ]
  },
  {
    "type": "section",
    "items": [
      {
        "type": "heading",
        "defaultValue": "Weather",
        "id": "TAB_WEATHER"
      },
      {
        "type": "text",
        "defaultValue": "Shake or tap to change view between Sunset/Sunrise, Current Weather and Forecast Weather"
      },
      {
        "type": "toggle",
        "messageKey": "SunsetOn",
        "label": "Turn Sunset/Sunrise & Moonphase On",
        "defaultValue": true
      },
      {
        "type": "toggle",
        "messageKey": "WeatherOn",
        "label": "Turn Current Weather On",
        "defaultValue": false
      },
      {
        "type": "toggle",
        "messageKey": "ForecastWeatherOn",
        "label": "Turn Forecast Weather On",
        "defaultValue": false
      },
      {
        "type": "toggle",
        "messageKey": "WeatherUnit",
        "label": "Temperature in Fahrenheit",
        "defaultValue": false
      },
      {
        "type": "select",
        "messageKey": "WeatherProv",
        "defaultValue": "ds",
        "label": "Weather Provider",
        "options": [
          {
            "label": "Open-Meteo",
            "value": "ds"
          },
          {
            "label": "OpenWeatherMap",
            "value": "owm"
          }
        ]
      },
      {
        "type": "input",
        "messageKey": "LocationQuery",
        "defaultValue": "",
        "label": "Location",
        "description": "Start typing a town, city or postcode and pick it from the list. Leave it blank to use your phone's location (GPS) for weather and sunrise & sunset times. Place search data from ©OpenStreetMap (Photon) and GeoNames (Open-Meteo).",
        "attributes": {
          "placeholder": "Leave blank to use GPS",
          "autocomplete": "off",
          "autocorrect": "off",
          "spellcheck": "false"
        }
      },
      {
        "type": "text",
        "id": "LOCATION_STATUS",
        "defaultValue": ""
      },
      {
        "type": "input",
        "messageKey": "Lat",
        "defaultValue": "",
        "label": "Latitude"
      },
      {
        "type": "input",
        "messageKey": "Long",
        "defaultValue": "",
        "label": "Longitude"
      },
      {
        "type": "input",
        "messageKey": "APIKEY_User",
        "defaultValue": "",
        "label": "API Key",
        "description": "Weather data uses Open-Meteo by default which does not require an API key.  If you prefer OpenWeatherMap, you can <a href =https://home.openweathermap.org/users/sign_up/>register for a free personal API key here</a>.",
        "attributes": {
          "placeholder": "Paste OpenWeatherMap API Key, leave blank for Open-Meteo"
        }
      },
      {
        "type": "slider",
        "messageKey": "UpSlider",
        "defaultValue": 30,
        "label": "Update frequency (minutes)",
        "description": "More frequent requests will drain your phone battery more quickly",
        "min": 15,
        "max": 120,
        "step": 15
      }
    ]
  },
  {
    "type": "section",
    "items": [
      {
        "type": "heading",
        "id": "TAB_DAY",
        "defaultValue": "Day"
      },
      {
        "type": "select",
        "messageKey": "DayTheme",
        "label": "Day theme",
        "defaultValue": "cs",
        "capabilities": [
          "COLOR"
        ],
        "options": [
          {
            "label": "Classic",
            "value": "cl"
          },
          {
            "label": "Inverted",
            "value": "in"
          },
          {
            "label": "White",
            "value": "wh"
          },
          {
            "label": "Black",
            "value": "bk"
          },
          {
            "label": "Blue",
            "value": "bu"
          },
          {
            "label": "Purple",
            "value": "pu"
          },
          {
            "label": "Black & Green",
            "value": "gr"
          },
          {
            "label": "White & Blue (plus Red on round)",
            "value": "rb"
          },
          {
            "label": "Cream & Sky",
            "value": "cs"
          },
          {
            "label": "Navy & White",
            "value": "nc"
          },
          {
            "label": "Orange",
            "value": "or"
          },
          {
            "label": "Night Red",
            "value": "nr"
          },
          {
            "label": "Custom colours",
            "value": "cu"
          }
        ]
      },
      {
        "type": "select",
        "messageKey": "DayThemeBW",
        "label": "Day theme",
        "defaultValue": "bk",
        "capabilities": [
          "BW"
        ],
        "options": [
          {
            "label": "Classic",
            "value": "cl"
          },
          {
            "label": "Inverted",
            "value": "in"
          },
          {
            "label": "White",
            "value": "wh"
          },
          {
            "label": "Black",
            "value": "bk"
          },
          {
            "label": "Grey Hour",
            "value": "gy"
          },
          {
            "label": "Custom colours",
            "value": "cu"
          }
        ]
      },
      {
        "type": "heading",
        "id": "DAY_CUSTOM_HEADING",
        "defaultValue": "Custom day colours",
        "size": 4
      },
      {
        "type": "select",
        "id": "DAY_LOAD_PRESET",
        "label": "Load colours from a preset",
        "description": "Copies a theme's colours into the pickers below, ready to change.",
        "defaultValue": "",
        "capabilities": [
          "COLOR"
        ],
        "options": [
          {
            "label": "Choose a preset...",
            "value": ""
          },
          {
            "label": "Classic",
            "value": "cl"
          },
          {
            "label": "Inverted",
            "value": "in"
          },
          {
            "label": "White",
            "value": "wh"
          },
          {
            "label": "Black",
            "value": "bk"
          },
          {
            "label": "Blue",
            "value": "bu"
          },
          {
            "label": "Purple",
            "value": "pu"
          },
          {
            "label": "Black & Green",
            "value": "gr"
          },
          {
            "label": "White & Blue (plus Red on round)",
            "value": "rb"
          },
          {
            "label": "Cream & Sky",
            "value": "cs"
          },
          {
            "label": "Navy & White",
            "value": "nc"
          },
          {
            "label": "Orange",
            "value": "or"
          },
          {
            "label": "Night Red",
            "value": "nr"
          },
          {
            "label": "My previous custom colours",
            "value": "mine"
          }
        ]
      },
      {
        "type": "select",
        "id": "DAY_LOAD_PRESET_BW",
        "label": "Load colours from a preset",
        "description": "Copies a theme's colours into the pickers below, ready to change.",
        "defaultValue": "",
        "capabilities": [
          "BW"
        ],
        "options": [
          {
            "label": "Choose a preset...",
            "value": ""
          },
          {
            "label": "Classic",
            "value": "cl"
          },
          {
            "label": "Inverted",
            "value": "in"
          },
          {
            "label": "White",
            "value": "wh"
          },
          {
            "label": "Black",
            "value": "bk"
          },
          {
            "label": "Grey Hour",
            "value": "gy"
          },
          {
            "label": "My previous custom colours",
            "value": "mine"
          }
        ]
      },
      {
        "type": "color",
        "messageKey": "FrameColor1",
        "defaultValue": "0x000000",
        "label": "Left Sidebar Colour",
        "allowGray": true,
        "capabilities": [
          "ROUND"
        ]
      },
      {
        "type": "color",
        "messageKey": "SideColor2",
        "defaultValue": "0x000000",
        "label": "Hour Background Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "SideColor1",
        "defaultValue": "0x000000",
        "label": "Minute Background Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "HourColor",
        "defaultValue": "0xFFFFAA",
        "label": "Hour Text Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "MinColor",
        "defaultValue": "0x00AAFF",
        "label": "Minute Text Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text3Color",
        "defaultValue": "0xFFFFFF",
        "label": "Day Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text6Color",
        "defaultValue": "0xFFFFFF",
        "label": "Date Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text1Color",
        "defaultValue": "0xFF0000",
        "label": "Steps Colour",
        "allowGray": true,
        "capabilities": [
          "HEALTH"
        ]
      },
      {
        "type": "color",
        "messageKey": "Text8Color",
        "defaultValue": "0xFFFFFF",
        "label": "Battery Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text9Color",
        "defaultValue": "0xFFFFFF",
        "label": "Bluetooth & Quiet Time Icon Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text2Color",
        "defaultValue": "0xFFFFAA",
        "label": "Sunset/Sunrise Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text4Color",
        "defaultValue": "0xFFFF55",
        "label": "Moon Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text5Color",
        "defaultValue": "0xFFFF55",
        "label": "Weather Icon Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text7Color",
        "defaultValue": "0xFFFFFF",
        "label": "Temperature Colour",
        "allowGray": true
      }
    ]
  },
  {
    "type": "section",
    "items": [
      {
        "type": "heading",
        "id": "TAB_NIGHT",
        "defaultValue": "Night"
      },
      {
        "type": "toggle",
        "messageKey": "NightTheme",
        "label": "Use a night theme",
        "description": "Between sunset and sunrise where you are (needs your location).",
        "defaultValue": false
      },
      {
        "type": "select",
        "messageKey": "NightThemeSel",
        "label": "Night theme",
        "defaultValue": "nr",
        "capabilities": [
          "COLOR"
        ],
        "options": [
          {
            "label": "Classic",
            "value": "cl"
          },
          {
            "label": "Inverted",
            "value": "in"
          },
          {
            "label": "White",
            "value": "wh"
          },
          {
            "label": "Black",
            "value": "bk"
          },
          {
            "label": "Blue",
            "value": "bu"
          },
          {
            "label": "Purple",
            "value": "pu"
          },
          {
            "label": "Black & Green",
            "value": "gr"
          },
          {
            "label": "White & Blue (plus Red on round)",
            "value": "rb"
          },
          {
            "label": "Cream & Sky",
            "value": "cs"
          },
          {
            "label": "Navy & White",
            "value": "nc"
          },
          {
            "label": "Orange",
            "value": "or"
          },
          {
            "label": "Night Red",
            "value": "nr"
          },
          {
            "label": "Custom colours",
            "value": "cu"
          }
        ]
      },
      {
        "type": "select",
        "messageKey": "NightThemeSelBW",
        "label": "Night theme",
        "defaultValue": "wh",
        "capabilities": [
          "BW"
        ],
        "options": [
          {
            "label": "Classic",
            "value": "cl"
          },
          {
            "label": "Inverted",
            "value": "in"
          },
          {
            "label": "White",
            "value": "wh"
          },
          {
            "label": "Black",
            "value": "bk"
          },
          {
            "label": "Grey Hour",
            "value": "gy"
          },
          {
            "label": "Custom colours",
            "value": "cu"
          }
        ]
      },
      {
        "type": "heading",
        "id": "NIGHT_CUSTOM_HEADING",
        "defaultValue": "Custom night colours",
        "size": 4
      },
      {
        "type": "select",
        "id": "NIGHT_LOAD_PRESET",
        "label": "Load colours from a preset",
        "description": "Copies a theme's colours into the pickers below, ready to change.",
        "defaultValue": "",
        "capabilities": [
          "COLOR"
        ],
        "options": [
          {
            "label": "Choose a preset...",
            "value": ""
          },
          {
            "label": "Classic",
            "value": "cl"
          },
          {
            "label": "Inverted",
            "value": "in"
          },
          {
            "label": "White",
            "value": "wh"
          },
          {
            "label": "Black",
            "value": "bk"
          },
          {
            "label": "Blue",
            "value": "bu"
          },
          {
            "label": "Purple",
            "value": "pu"
          },
          {
            "label": "Black & Green",
            "value": "gr"
          },
          {
            "label": "White & Blue (plus Red on round)",
            "value": "rb"
          },
          {
            "label": "Cream & Sky",
            "value": "cs"
          },
          {
            "label": "Navy & White",
            "value": "nc"
          },
          {
            "label": "Orange",
            "value": "or"
          },
          {
            "label": "Night Red",
            "value": "nr"
          },
          {
            "label": "My previous custom colours",
            "value": "mine"
          }
        ]
      },
      {
        "type": "select",
        "id": "NIGHT_LOAD_PRESET_BW",
        "label": "Load colours from a preset",
        "description": "Copies a theme's colours into the pickers below, ready to change.",
        "defaultValue": "",
        "capabilities": [
          "BW"
        ],
        "options": [
          {
            "label": "Choose a preset...",
            "value": ""
          },
          {
            "label": "Classic",
            "value": "cl"
          },
          {
            "label": "Inverted",
            "value": "in"
          },
          {
            "label": "White",
            "value": "wh"
          },
          {
            "label": "Black",
            "value": "bk"
          },
          {
            "label": "Grey Hour",
            "value": "gy"
          },
          {
            "label": "My previous custom colours",
            "value": "mine"
          }
        ]
      },
      {
        "type": "color",
        "messageKey": "FrameColor1N",
        "defaultValue": "0x000000",
        "label": "Left Sidebar Colour",
        "allowGray": true,
        "capabilities": [
          "ROUND"
        ]
      },
      {
        "type": "color",
        "messageKey": "SideColor2N",
        "defaultValue": "0x000000",
        "label": "Hour Background Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "SideColor1N",
        "defaultValue": "0x000000",
        "label": "Minute Background Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "HourColorN",
        "defaultValue": "0xFF0000",
        "label": "Hour Text Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "MinColorN",
        "defaultValue": "0xFF0000",
        "label": "Minute Text Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text3ColorN",
        "defaultValue": "0xFF5555",
        "label": "Day Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text6ColorN",
        "defaultValue": "0xFF5555",
        "label": "Date Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text1ColorN",
        "defaultValue": "0xFF5555",
        "label": "Steps Colour",
        "allowGray": true,
        "capabilities": [
          "HEALTH"
        ]
      },
      {
        "type": "color",
        "messageKey": "Text8ColorN",
        "defaultValue": "0xFF5555",
        "label": "Battery Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text9ColorN",
        "defaultValue": "0xFF5555",
        "label": "Bluetooth & Quiet Time Icon Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text2ColorN",
        "defaultValue": "0xAA0000",
        "label": "Sunset/Sunrise Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text4ColorN",
        "defaultValue": "0xAA0000",
        "label": "Moon Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text5ColorN",
        "defaultValue": "0xAA0000",
        "label": "Weather Icon Colour",
        "allowGray": true
      },
      {
        "type": "color",
        "messageKey": "Text7ColorN",
        "defaultValue": "0xFF5555",
        "label": "Temperature Colour",
        "allowGray": true
      },
      {
        "type": "input",
        "messageKey": "CustomColourMemory",
        "defaultValue": "",
        "id": "CUSTOM_COLOUR_MEMORY"
      }
    ]
  },
  {
    "type": "submit",
    "defaultValue": "SAVE"
  },
  {
    "type": "heading",
    "defaultValue": "version v5.2",
    "size": 6
  },
  {
    "type": "heading",
    "defaultValue": "Made in UK",
    "size": 6
  }
];
