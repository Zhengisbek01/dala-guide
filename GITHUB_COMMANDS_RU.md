# Команды для GitHub

Откройте папку проекта в терминале и выполните:

```bash
git init
git add .
git commit -m "Initial commit: Dala Guide"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dala-guide.git
git push -u origin main
```

Замените `YOUR_USERNAME` на ваш GitHub username.

Если репозиторий уже создан и файлы нужно обновить:

```bash
git add .
git commit -m "Fix Vercel deployment files"
git push
```
