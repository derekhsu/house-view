# House View 360 - 現代建案全景展示系統

[![Netlify Status](https://api.netlify.app/api/v1/badges/698c2b711c2f44544f6ad66c/deploy-status)](https://698c2b711c2f44544f6ad66c--house-viewer-prototype.netlify.app)

這是一個基於 Vite + React + TypeScript 構建的現代化 360 度全景室內裝潢展示系統。專為房地產建案展示與室內設計作品集打造，提供流暢、高品質的虛擬看屋體驗。

**🔗 線上展示網址：** [https://698c2b711c2f44544f6ad66c--house-viewer-prototype.netlify.app](https://698c2b711c2f44544f6ad66c--house-viewer-prototype.netlify.app)

## ✨ 核心功能

- **360° 全景導覽**：採用高性能 Pannellum 引擎，支援高品質 equirectangular 全景圖渲染。
- **多場景虛擬導覽 (Virtual Tour)**：實作「客廳」與「書房」之間的互通導覽，模擬真實走動感。
- **互動式熱點 (Hotspots)**：在 360 畫面中精確定位門口或通道，點擊即可切換場景。
- **現代化 UI 介面**：
  - **同步導航列**：底部按鈕會隨場景切換自動更新高亮狀態。
  - **自定義全螢幕模式**：支援一鍵進入滿版沉浸式體驗，並自動優化解析度 (Resize Observer)。
- **自動化發佈流程**：整合 Netlify CLI 與 GitHub，支援一鍵部署。
- **Vite 資產優化**：自動處理圖片 Hash，徹底解決全景圖更新時的瀏覽器快取問題。

## 🚀 技術棧

- **框架**: React 19
- **開發工具**: Vite 8, Bun (高效能運行環境)
- **全景引擎**: [Pannellum](https://pannellum.org/)
- **樣式**: Tailwind CSS v4
- **圖標**: Lucide React
- **部署**: Netlify

## 🛠️ 開發與部署

### 本地開發

```bash
# 安裝依賴
bun install

# 啟動開發伺服器
bun dev
```

### 構建與發佈

```bash
# 執行正式編譯並部署至 Netlify
bun run deploy
```

## 📂 專案結構

- `src/components/PanoramaViewer.tsx`: 核心全景組件，封裝了 Pannellum 引擎與自動調整大小邏輯。
- `src/assets/panorama/`: 存放高品質全景原始圖。
- `App.tsx`: 場景配置與主要 UI 邏輯。

## 📝 授權

此專案採用 MIT 授權。

---
© 2026 House View 360 - 您的空間展示專家
