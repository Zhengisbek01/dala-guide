# Dala Guide

**Dala Guide** — туристический веб-гид по Алматинской области: 22 локации, культурные советы, мультиязычный интерфейс и AI-планировщик маршрутов.

## Стек

- React 18
- Vite
- Vercel Serverless Function `/api/chat`
- Anthropic Claude API для AI-чата

## Локальный запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```

Результат сборки будет в папке:

```text
dist
```

## Настройки для Vercel

На экране Import Project поставьте:

```text
Framework Preset: Vite
Root Directory: ./
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

## Переменные окружения для AI-чата

В Vercel откройте:

```text
Project Settings → Environment Variables
```

Добавьте:

```text
ANTHROPIC_API_KEY=ваш_ключ
```

Опционально:

```text
ANTHROPIC_MODEL=claude-sonnet-4-20250514
```

Если ключ не добавить, сайт всё равно соберётся и откроется, но AI-чат будет показывать сообщение о недоступности.

## Загрузка на GitHub

```bash
git init
git add .
git commit -m "Initial commit: Dala Guide"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dala-guide.git
git push -u origin main
```

Важно: `package.json`, `index.html`, `src`, `api` и `vercel.json` должны лежать в корне репозитория, а не внутри лишней вложенной папки.
