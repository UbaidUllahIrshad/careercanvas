# CareerCanvas

CareerCanvas is a job portal for candidates and employers. Candidates can search for jobs, apply, and save listings. Employers can post and manage jobs and view applications.

## Features

- Browse and search jobs by keyword and city
- Register and sign in as a candidate or employer
- Apply for jobs and save jobs
- Post, edit, and delete job listings
- View applicants for jobs you posted
- See the three most recent jobs on the homepage

## Tech stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- Database: PostgreSQL with Prisma
- Authentication: JSON Web Tokens

## Requirements

- Node.js and npm
- PostgreSQL

## Setup

Clone the repository, then install the frontend and backend dependencies in separate terminals:

```sh
cd backend
npm install
```

```sh
cd frontend
npm install
```

Create a `backend/.env` file and set your PostgreSQL connection string and a private JWT secret:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/job_portal?schema=public"
JWT_SECRET="replace-this-with-a-private-secret"
CLIENT_URL="http://localhost:5173"
PORT=5000
```

Replace `USER` and `PASSWORD` with your PostgreSQL credentials. Do not commit this file or share your secrets.

Create the database tables and generate the Prisma client:

```sh
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

## Run locally

Start the backend in one terminal:

```sh
cd backend
npm run dev
```

Start the frontend in another terminal:

```sh
cd frontend
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Useful frontend commands

Run these from the `frontend` directory:

```sh
npm run build
npm run lint
```
