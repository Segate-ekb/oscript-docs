#!/bin/bash
# Прогон тестов: bash tools/тесты.sh [опции oneunit, например -s Модель --mode flat]
# На машине разработчика берёт OneScript и oneunit из ovm (stable). Библиотеки oneunit — из его
# же пакета, а не из общего каталога: там версии могли разойтись. Зависимости движка —
# из oscript_modules репозитория. Там, где ovm нет (CI), зовёт oneunit как есть.
cd "$(dirname "$0")/.." || exit 1
OVM="$HOME/.local/share/ovm/stable"
ONEUNIT="$OVM/lib/oneunit"
if [ -d "$ONEUNIT/oscript_modules" ]; then
	OSCRIPT_CONFIG="lib.system=$ONEUNIT/oscript_modules;lib.additional=$PWD/oscript_modules" \
		"$OVM/bin/oscript" "$ONEUNIT/src/cli/main.os" execute -r "$@"
else
	oneunit execute -r "$@"
fi
