# 業務制度 Business System

行動辦公室 > 業務中心底下的獨立功能網站。此版本為「業務制度｜制度優勢說明」長頁網站。

預計部署網址：

```txt
https://kiddd1995.github.io/business-system/
```

## 建立專案

```bash
npm create vite@latest business-system -- --template react
cd business-system
npm install
```

本專案已設定：

- Vite base path：`/business-system/`
- 單頁長頁設計，部署於 `/business-system/`
- GitHub Pages Actions workflow：`.github/workflows/deploy.yml`

## 本機測試

```bash
npm install
npm run dev
```

瀏覽：

```txt
http://localhost:5173/business-system/
```

正式建置：

```bash
npm run build
```

預覽建置結果：

```bash
npm run preview
```

## GitHub 初始化與推送

```bash
git init
git add .
git commit -m "Create business system site"
git branch -M main
git remote add origin https://github.com/kiddd1995/business-system.git
git push -u origin main
```

## GitHub Pages 設定

1. 到 GitHub repository 的 `Settings`
2. 進入 `Pages`
3. `Build and deployment` 的 `Source` 選擇 `GitHub Actions`
4. 推送到 `main` 後，Actions 會自動建置並部署 `dist`
