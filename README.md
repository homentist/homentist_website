# HOMENTIST 本序 — 官方網站

純靜態網站（HTML + 圖片），不需要任何建置工具。

> 📘 想自己改文字、換照片、新增案例？請看 **[GUIDE.md 操作手冊](GUIDE.md)**。

## 頁面結構

| 網址 | 檔案 | 內容 |
|---|---|---|
| `/` | `index.html` | 首頁 |
| `/about/` | `about/index.html` | About 品牌理念 |
| `/projects/` | `projects/index.html` + `projects/img/` | 案例作品（`/projects/#case-1` ~ `#case-12` 直接開啟各案例） |
| `/plans/` | `plans/index.html` | Plan & Process 服務方案 |
| `/faq/` | `faq/index.html` | FAQ 常見問題 |
| `/contact/` | `contact/index.html` | Contact & Book 聯絡與預約 |

- `assets/img/`：首頁、About、FAQ、Contact 共用的照片與 Logo 圖。
- `projects/img/`：案例頁照片，檔名 `cNN-KK.jpg`（NN = 第幾個案例，KK = 第幾張）。
- 站內連結全部是相對路徑（例如 `about/index.html`、`../projects/index.html`），放在 Netlify、GitHub Pages、Cloudflare Pages 或直接在電腦上開檔都能互相連結。

## 部署到 Netlify

1. Netlify → **Add new site → Import an existing project → GitHub**，選 `homentist/homentist_website`。
2. Branch：`main`。Build command：留空。Publish directory：`/`（根目錄，`netlify.toml` 已設定好）。
3. 按 **Deploy**。之後每次推到 `main` 會自動重新上線。

## 本機預覽

```bash
python3 -m http.server 8000
# 開啟 http://localhost:8000/
```
