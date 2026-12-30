#!/bin/bash
# OneScript с зависимостями репозитория: bash tools/oscript.sh src/cmd/main.os dev docs
# На машине разработчика берёт текущий OneScript из ovm, а библиотеки — из oscript_modules
# репозитория и больше ниоткуда: чужие версии из общего каталога на результат не влияют.
# Общему каталогу библиотек нужен загрузчик пакетов, opm install -l его не кладёт.
# Там, где ovm нет (CI), зовёт oscript как есть.
OVM="$HOME/.local/share/ovm/current"
MODULES="$(cd "$(dirname "$0")/.." && pwd)/oscript_modules"
if [ -x "$OVM/bin/oscript" ]; then
	[ -f "$MODULES/package-loader.os" ] || cp "$OVM/lib/package-loader.os" "$MODULES/"
	OSCRIPT_CONFIG="lib.system=$MODULES" exec "$OVM/bin/oscript" "$@"
else
	OSCRIPT_CONFIG="lib.additional=$MODULES" exec oscript "$@"
fi
