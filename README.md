# 本機啟動說明（Frontend）

建議啟動順序：**資料庫 → 後端 → 前端**。以下路徑以專案根目錄為 `demo2` 為例。

## 前置需求

- **Docker Desktop**（啟動 PostgreSQL）
- **JDK 21**（啟動後端）
- **Node.js**（建議與 Vite 相容版本；本專案使用 Vite 5）

## 1. 啟動資料庫（PostgreSQL）

資料庫由 `backend` 目錄下的 Docker Compose 定義，請先進入該目錄：

```bash
cd ../backend
docker compose up -d
```

若專案根目錄就是目前工作目錄，也可寫成：

```bash
cd backend
docker compose up -d
```

停止資料庫：

```bash
cd backend
docker compose down
```

## 2. 啟動後端（Spring Boot）

```bash
cd backend
./mvnw spring-boot:run
```

預設 API：`http://localhost:8080`  
CORS 已允許前端來源：`http://localhost:5173`

## 3. 啟動前端（Vite）

**請在 `frontend` 目錄下執行**（勿在專案根目錄執行，否則找不到 `package.json`）：

```bash
cd frontend
npm install
npm run dev
```

瀏覽器開啟：`http://localhost:5173/`

常用頁面：

- 註冊：`http://localhost:5173/register`
- 登入：`http://localhost:5173/login`
- 圖書列表：`http://localhost:5173/books`

### 選用：指定後端 API 位址

預設前端會呼叫 `http://localhost:8080`。若要改為其他位址，可建立 `frontend/.env.local`：

```bash
VITE_API_BASE_URL=http://localhost:8080
```

修改後請重新執行 `npm run dev`。

停止前端：在執行 `npm run dev` 的終端機按 **Ctrl+C**。

## 4. 一鍵參考（三個終端機分開執行）

**終端機 A — 資料庫**

```bash
cd backend && docker compose up -d
```

**終端機 B — 後端**

```bash
cd backend && ./mvnw spring-boot:run
```

**終端機 C — 前端**

```bash
cd frontend && npm install && npm run dev
```
