## Airport Lounge Crowd Forecasting Dashboard

This project is a small full‑stack demo application for an **Airport Lounge Crowd Forecasting System**.  
It consists of:

- **Backend (Node.js / Express)**:  
  - Serves forecast data (or proxies an existing ML forecast API).  
  - Computes a **rule‑based staffing plan** for the next 6 hours.  
  - Generates a downloadable **PDF staffing recommendation report**.

- **Frontend (React + Recharts)**:  
  - Displays the 6‑hour forecast as a **line chart** and **table**.  
  - Highlights the **peak hour**.  
  - Shows **current hour forecast**, **maximum forecasted crowd**, and **average crowd**.  
  - Allows users to **generate a staffing plan** and **download a PDF report**.

### Project Structure

- `backend/` – Node.js + Express REST API  
- `frontend/` – React dashboard UI (Vite + Recharts)

### Prerequisites

- Node.js 18+ and npm

---

## Backend Setup (`backend/`)

```bash
cd backend
npm install
npm run dev   # or: npm start
```

By default, the backend will:

- Expose:
  - `GET /api/forecast` – 6‑hour forecast
  - `POST /api/staffing-plan` – staffing recommendations
  - `GET /api/staffing-report` – downloadable PDF report
- Try to use an external ML forecast API if configured, otherwise fall back to a simple demo forecast generator.

### Environment Variables

Create a `.env` file in `backend/` (optional):

- **`PORT`** – HTTP port for the backend (default: `4000`)  
- **`ML_API_BASE_URL`** – Base URL of an existing ML service that exposes `GET /api/forecast`.  
  - Example: `http://localhost:5001`

If `ML_API_BASE_URL` is not set, the backend uses an internal mock forecast generator.

---

## Frontend Setup (`frontend/`)

```bash
cd frontend
npm install
npm run dev
```

Then open the printed URL (usually `http://localhost:5173`) in your browser.

The frontend expects the backend to be running at `http://localhost:4000` by default.  
You can adjust this in `frontend/src/config.js`.

---

## High‑Level Architecture

- **Forecast Service** (`backend/src/services/forecastService.js`):  
  Encapsulates access to the ML forecast API or the internal mock generator.

- **Staffing Optimization Service** (`backend/src/services/staffingService.js`):  
  Applies the hard‑coded staffing rules and (optionally) a simple integer‑programming style optimizer.

- **PDF Generator Service** (`backend/src/services/pdfService.js`):  
  Uses `pdfkit` to build the **Airport Lounge Staffing Recommendation Report**.

All business logic is separated into services, with Express routes acting as thin HTTP adapters.

