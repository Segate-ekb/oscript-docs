#!/bin/bash
# Прогон тестов: bash tools/тесты.sh [опции oneunit, например -s Модель --mode flat]
# На машине разработчика берёт OneScript и oneunit из ovm (stable), а зависимости —
# из oscript_modules репозитория; там, где ovm нет (CI), зовёт oneunit как есть.
cd "$(dirname "$0")/.." || exit 1
OVM="$HOME/.local/share/ovm/stable"
if [ -d "$OVM/lib/oneunit" ]; then
	bash tools/oscript.sh "$OVM/lib/oneunit/src/cli/main.os" execute -r "$@"
else
	oneunit execute -r "$@"
fi
