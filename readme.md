# Notes App

A simple Notes application built with **NestJS** (backend) and **Next.js / React** (frontend) using **React Query** for state management. Users can create, edit, delete and archive notes.

---

## Table of Contents

- [Technologies](#technologies)  
- [Requirements](#requirements)  
- [Installation](#installation)  
- [Running the App](#running-the-app)  
- [Environment Variables](#environment-variables)  
- [API Endpoints](#api-endpoints)  
- [Frontend Structure](#frontend-structure)  
- [Notes](#notes)  

---

## Technologies

- **Backend**: NestJS, TypeORM, PostgreSQL  
- **Frontend**: Next.js 15, React, React Query, TailwindCSS  
- **Database**: PostgreSQL 15  

---

## Requirements

Make sure you have the following installed:

| Tool / Engine | Version |
|---------------|---------|
| Node.js       | 20.6.0  |
| npm           | 9.6.7   |
| Docker        | 24.1.0  |
| Docker Compose| 2.21.0  |
| PostgreSQL    | 15      |

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/hirelens-challenges/VargasGuerrieri-934309.git
cd notes-app
```

Install dependencies for both frontend and backend:
```bash
cd backend
npm install

cd ../frontend
npm install
```

Running the App
Start PostgreSQL (Docker)
```bash
docker-compose up -d
This will start a PostgreSQL container with the database for the app.
```

Backend
```bash
cd backend
npm run start:dev
```
By default, the backend runs on http://localhost:3001.

Frontend
```bash
cd frontend
npm run dev
```
The frontend will run on http://localhost:3000.

Environment Variables
Create a .env file in the root directory:
```bash
DB_HOST=localhost
DB_PORT=5432
DB_USER=notes_user
DB_PASSWORD=notes_pass
DB_NAME=notes_db
```
API Endpoints
Notes
Method	    Endpoint	            Description
GET	        /notes?archived=false	Get all unarchived notes
POST	    /notes	                Create a new note
PATCH	    /notes/:id	            Update a note
DELETE	    /notes/:id	            Delete a note

Frontend Structure
src/
│   app/
│   │
│   ├─ components/
│   │  ├─ AddNoteForm.tsx
│   │  ├─ NotesList.tsx
│   │  └─ EditNoteModal.tsx
│   │
│   ├─ hooks/
│   │  ├─ useNotes.ts
│   │  ├─ useAddNote.ts
│   │  ├─ useUpdateNote.ts
│   │  ├─ useDeleteNote.ts
│   │  └─ useArchiveNote.ts
│   │
│   ├─ pages.tsx
│   ├─ layout.tsx
│   ├─ NotesProvider.tsx
│   │
│   └─ globals.css
│
└─ types.ts

Notes
The app uses React Query for data fetching and cache management.

TailwindCSS is used for styling.

All notes can have multiple categories, and users can filter by category.

Ensure Docker is running before starting the backend if you rely on the PostgreSQL container.