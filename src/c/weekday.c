#include <pebble.h>
#include "weekday.h"
#include "string.h"

// Weekday names in the date languages (as Tangent's), in capitals
#define LANGS 11
static const char *const CODES[LANGS] = {"en", "es", "fr", "de", "it", "pt", "sv", "da", "no", "fi", "nl"};
static const char *const WDAY[LANGS][7] = {
  {"SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"},
  {"DOM", "LUN", "MAR", "MIE", "JUE", "VIE", "SAB"},
  {"DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"},
  {"SON", "MON", "DIE", "MIT", "DON", "FRE", "SAM"},
  {"DOM", "LUN", "MAR", "MER", "GIO", "VEN", "SAB"},
  {"DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SAB"},
  {"SÖN", "MÅN", "TIS", "ONS", "TOR", "FRE", "LÖR"},
  {"SØN", "MAN", "TIR", "ONS", "TOR", "FRE", "LØR"},
  {"SØN", "MAN", "TIR", "ONS", "TOR", "FRE", "LØR"},
  {"SU", "MA", "TI", "KE", "TO", "PE", "LA"},
  {"ZO", "MA", "DI", "WO", "DO", "VR", "ZA"},
};

// The language to use: the one chosen, or the watch's own (English if it's not one of them)
static int prv_lang(int lang) {
  if (lang >= 1 && lang <= LANGS) return lang - 1;
  const char *sys = i18n_get_system_locale();
  for (int i = 0; i < LANGS; i++) {
    if (strncmp(sys, CODES[i], 2) == 0) return i;
  }
  if (strncmp(sys, "nb", 2) == 0) return 8;   // Norwegian Bokmål
  return 0;
}

void fetchwday(int WD, int lang, char *iterweekday) {
  if (WD < 0 || WD > 6) WD = 0;
  strcpy(iterweekday, WDAY[prv_lang(lang)][WD]);
}

uint8_t date_lang_index(const char *code) {
  for (int i = 0; i < LANGS; i++) {
    if (strcmp(code, CODES[i]) == 0) return i + 1;
  }
  return 0;   // "auto": the watch's own
}
