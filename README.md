# oscript-docs

Движок документации на OneScript. Каталог markdown-страниц рядом с кодом превращается
в статический сайт: меню и вкладки — из каталогов, оглавление — из заголовков, облик —
[oscript-ui](https://github.com/Segate-ekb/oscript-ui).

```sh
opm install oscript-docs@develop   # пока выходят dev-сборки, канал называют явно

oscript-docs dev ./docs       # пишу и смотрю: вкладка обновляется сама
oscript-docs build ./docs     # собрал: статические файлы в ./site
oscript-docs preview ./site   # посмотрел собранное как есть
oscript-docs check ./docs     # проверка ссылок, код выхода 1 при ошибках
```

Нужен OneScript 2.2.1 — и только там, где сайт пишут и собирают: готовый каталог раздаст любой
веб-сервер.

Документация — в [docs](docs/index.md), она же собирается этим движком.

## Разработка

```sh
for p in oscript-ui@1.0.0-dev.1 oscript-md@0.4.0 winow@1.0.1 asserts@1.6.2 oneunit@0.5.2; do opm install -l $p; done

bash tools/тесты.sh                                  # все тесты
bash tools/oscript.sh src/cmd/main.os dev docs       # команда прямо из репозитория
```

Двум тестам поиска нужен `node`: они выполняют скрипт страницы. Без него тесты пропускаются.

Состав библиотеки записан в `lib.config`: `src/модель` — страницы и меню, `src/текст` —
markdown, `src/сайт` — настройка, облик, поиск и сборка, `src/раздача` — ответы на
адреса, `src/приложение` — консольная команда. Веб-сервер на winow лежит в `src/сервер` отдельно
от библиотеки: его загружают только `dev` и `preview`.

## Лицензия

MIT.
