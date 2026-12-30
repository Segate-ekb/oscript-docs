# oscript-docs

Движок документации на OneScript. Каталог markdown-страниц рядом с кодом превращается
в статический сайт: меню и вкладки — из каталогов, оглавление — из заголовков, облик —
[oscript-ui](https://github.com/Segate-ekb/oscript-ui).

```sh
opm install oscript-docs

oscript-docs serve ./docs     # тестовый сайт: поправили файл — обновили вкладку
oscript-docs build ./docs     # статические файлы в ./site
oscript-docs check ./docs     # проверка ссылок, код выхода 1 при ошибках
```

Документация — в [docs](docs/index.md), она же собирается этим движком.

## Разработка

```sh
opm install -l oscript-ui@1.0.0-dev.1 && opm install -l oscript-md@0.3.0 && opm install -l asserts@1.6.2

bash tools/тесты.sh                                  # все тесты
bash tools/oscript.sh src/cmd/main.os serve docs     # команда прямо из репозитория
```

Состав библиотеки записан в `lib.config`: `src/модель` — страницы и меню, `src/текст` —
markdown, `src/сайт` — настройка, облик и сборка, `src/приложение` — консольная команда.

## Лицензия

MIT.
