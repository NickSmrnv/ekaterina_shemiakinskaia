# Портфолио Екатерины Шемякинской

Одностраничное редакционное портфолио научного журналиста и коммуникатора. Проект собран на React, Vite и TypeScript, использует Tailwind CSS как базовый CSS-слой и Framer Motion для scroll- и 3D-анимаций.

## Запуск

Требуется Node.js 22+ и npm 10+.

```bash
npm install
npm run dev
```

Полезные команды:

```bash
npm run lint     # статическая проверка
npm run build    # TypeScript + production-сборка
npm run preview  # локальный просмотр папки dist
```

## Где обновлять контент

### Публикации

После первого деплоя версии с редактором добавьте `admin/` к адресу портфолио в строке браузера.

1. Создайте ключ GitHub. Владелец репозитория может использовать [fine-grained ключ](https://github.com/settings/personal-access-tokens/new?name=Portfolio+publications&target_name=NickSmrnv&contents=write) для `ekaterina_shemiakinskaia` с правом `Contents: Read and write`. Приглашённый соавтор с правом записи использует собственный [classic ключ](https://github.com/settings/tokens/new?description=Portfolio+publications&scopes=public_repo) с правом `public_repo`. Запись в `main` должна быть разрешена правилами ветки.
2. Введите логин GitHub и созданный ключ. Редактор сверит аккаунт и доступ к репозиторию. Ключ используется для запросов к GitHub в текущей вкладке. После выхода или перезагрузки войдите заново.
3. Измените карточки или статьи и нажмите «Опубликовать». Сохранение создаёт коммит с файлом `src/data/publications.json` в `main`. После успешного запуска **Deploy to GitHub Pages** изменения появятся на сайте. Ссылка на статус деплоя есть в админке.

У каждой карточки выберите, в каких языковых версиях сайта её показывать. В настройках статьи для каждой версии можно показать заголовок со ссылкой, оставить только заголовок или скрыть статью целиком. Если английское название или заголовок пустые, сайт использует русский текст. Исходные данные скрытых карточек и статей остаются в репозитории и доступны в админке.

Для карточки можно выбрать акцент из палитры или задать свой цвет. Логотип в формате PNG, JPG, WebP или SVG сохраняется с остальными правками после публикации. Редактор уменьшает изображение перед сохранением. Новые и изменённые ссылки на статьи должны начинаться с `https://`.

Удаление статьи или карточки нужно подтвердить. При удалении карточки из черновика удаляются и все её статьи. На сайте удаление применится после публикации изменений.

### Остальные разделы

Тексты об авторе, спецпроекте, образовании и контактах находятся в `src/data/portfolio.ts`.

## Структура

```text
src/
  components/       секции и переиспользуемые UI-компоненты
  admin/            редактор публикаций и интеграция с GitHub
  data/             контент портфолио и файл публикаций
  App.tsx            композиция страницы
  styles.css         дизайн-система, сетки и адаптивность
public/
  favicon.svg
  og-image.svg/jpg
  site.webmanifest
```

Анимации учитывают системную настройку `prefers-reduced-motion`. Основной контент остается доступным без hover и сложного движения. Контрольные размеры интерфейса: 375, 768 и 1440 px.

## Деплой

### Vercel

1. Импортируйте репозиторий в Vercel.
2. Framework Preset: `Vite`.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.

Эти параметры уже продублированы в `vercel.json`.

### Netlify

Импортируйте репозиторий — команда сборки и папка публикации будут прочитаны из `netlify.toml`. SPA-redirect также настроен.

### GitHub Pages

Workflow `.github/workflows/deploy-pages.yml` собирает и публикует сайт при push в `main`.

Для Pages должен использоваться только этот workflow: он запускает сборку Vite и публикует папку `dist`. Не добавляйте параллельный Jekyll workflow — он публикует исходный `index.html` без сборки приложения и может перезаписать рабочую версию сайта.

Адрес после публикации:

```text
https://nicksmrnv.github.io/ekaterina_shemiakinskaia/
```

1. Откройте **Settings → Pages** репозитория.
2. В **Build and deployment → Source** выберите **GitHub Actions**.
3. Отправьте изменения в ветку `main` или запустите workflow вручную.

Workflow передает Vite базовый путь `/ekaterina_shemiakinskaia/`, а runtime-изображения используют `import.meta.env.BASE_URL`. Поэтому фото и логотипы корректно загружаются из подпапки GitHub Pages. Файл `.nojekyll` отключает обработку Jekyll.

## SEO

В `index.html` настроены title, description, canonical, Open Graph, Twitter Card, robots, favicon, web manifest и JSON-LD `ProfilePage` + `Person`. В `public/sitemap.xml` находится карта сайта для Google Search Console и Яндекс Вебмастера.

После первой публикации:

1. Добавьте сайт в Google Search Console и Яндекс Вебмастер.
2. Получите выданные сервисами коды подтверждения.
3. Добавьте в `<head>` файла `index.html` метатеги `google-site-verification` и `yandex-verification` с реальными кодами.
4. Отправьте в обоих кабинетах карту сайта:

```text
https://nicksmrnv.github.io/ekaterina_shemiakinskaia/sitemap.xml
```

Проверочные коды нельзя заполнять заранее: Google и Яндекс создают их отдельно для подтвержденного аккаунта. У project-сайта GitHub Pages файл `robots.txt` расположен в подпапке репозитория, а не в корне `nicksmrnv.github.io`; поэтому sitemap следует обязательно отправить через кабинеты вебмастеров. Для полноценного корневого `robots.txt` понадобится собственный домен или отдельный репозиторий `nicksmrnv.github.io`.
