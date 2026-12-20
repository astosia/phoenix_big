#pragma once
#include <pebble.h>
// The weekday's name (Sunday 0) in a date language: 0 the watch's own, 1 en, 2 es, 3 fr, 4 de, 5 it,
// 6 pt, 7 sv, 8 da, 9 no, 10 fi, 11 nl
void fetchwday(int WD, int lang, char *iterweekday);
// A date language from the settings page's code ("auto", "en", "es", ...)
uint8_t date_lang_index(const char *code);
