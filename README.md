# Vendor Onboarding Portal

Mini Vendor Management System with React + TypeScript frontend and FastAPI backend.

## Screenshot

![Vendor Onboarding Portal](frontend/public/vendor-onboarding-preview.png)

## Backend (FastAPI)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Runs at `http://127.0.0.1:8000`.

## Frontend (React + TypeScript)

```bash
cd frontend
npm install
npm run dev
```

Runs at `http://127.0.0.1:5173`.

## Features

- Register vendors with `name`, `category`, and `contact_email`
- Default vendor status: `Pending Approval`
- List all vendors
- Filter vendors by category
- Approve vendor status from UI
- Basic form validation
