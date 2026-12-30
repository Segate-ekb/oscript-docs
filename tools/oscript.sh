#!/bin/bash
# OneScript с зависимостями репозитория: bash tools/oscript.sh src/cmd/main.os serve docs
# На машине разработчика берёт OneScript из ovm (stable), а зависимости — из oscript_modules;
# там, где ovm нет (CI), зовёт oscript как есть.
OVM="$HOME/.local/share/ovm/stable"
MODULES="$(cd "$(dirname "$0")/.." && pwd)/oscript_modules"
if [ -x "$OVM/bin/oscript" ]; then
	OSCRIPT_CONFIG="lib.system=$OVM/lib;lib.additional=$MODULES" "$OVM/bin/oscript" "$@"
else
	OSCRIPT_CONFIG="lib.additional=$MODULES" oscript "$@"
fi
