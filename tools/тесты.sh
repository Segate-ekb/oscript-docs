#!/bin/bash
# Прогон тестов: bash tools/тесты.sh [опции oneunit, например -s Модель --mode flat]
cd "$(dirname "$0")/.." || exit 1
exec bash tools/oscript.sh oscript_modules/oneunit/src/cli/main.os execute -r "$@"
