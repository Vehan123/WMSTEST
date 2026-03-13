# Employee Management System

A full-stack Employee Management System built with Node.js/Express backend and React (Vite) frontend.

## Tech Stack

- **Backend**: Node.js, Express, better-sqlite3
- **Frontend**: React 18, Vite 5

## Features

- View all employees in a sortable table
- Add, edit, and delete employees
- Filter by department (server-side)
- Search by name, email, or role (client-side)
- Form validation with error messages
- Delete confirmation modal

## Setup & Running

### Prerequisites
- Node.js 18+

### Install dependencies

```bash
npm run install:all
```

### Run the backend (port 5000)

```bash
npm run server
```

### Run the frontend (port 5173)

```bash
npm run client
```

Open http://localhost:5173 in your browser.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/employees | List all (supports ?department= filter) |
| GET | /api/employees/:id | Get one employee |
| POST | /api/employees | Create employee |
| PUT | /api/employees/:id | Update employee |
| DELETE | /api/employees/:id | Delete employee (204) |
| GET | /api/health | Health check |

## Employee Fields

- `id` — auto-increment
- `name` — full name
- `email` — unique email
- `department` — one of: Engineering, Marketing, Sales, HR, Finance, Operations, Design, Legal
- `role` — job title/role
- `hire_date` — YYYY-MM-DD
