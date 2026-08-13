# Job Application Tracker

A full-stack web application for tracking job applications through their stages, from not applied through to offer or rejection. Built as a portfolio project.

I built this because I wanted a reliable way to keep track of every application I make. I know I'll be applying to a lot of roles, and instead of forgetting whether I'd already applied somewhere, I wanted something I could check back on. I also find spreadsheets confusing, so I built the tool I actually wanted to use.

## Tech Stack

**Frontend**
- React (with Vite)
- JavaScript
- CSS

**Backend**
- Java 21
- Spring Boot 3.3
- Spring Data JPA
- Bean Validation

**Database**
- PostgreSQL (run in Docker)

**Tools**
- Maven
- Docker / Docker Compose
- Git

## Features

- Create, view, and delete job applications
- Each application tracks company, role, status, dates, and notes
- Status stages: Not Applied, Applied, Online Assessment, Interview, Final Interview, Offer, Rejected
- REST API backend with a React frontend
- Data persisted in a PostgreSQL database

## Architecture

The app is split into a backend and a frontend:

- The **backend** is a Spring Boot REST API that handles data and talks to the database.
- The **frontend** is a React app that provides the user interface and calls the backend API.
- The **database** is PostgreSQL, run in a Docker container.

```
React frontend  ->  Spring Boot REST API  ->  PostgreSQL database
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/applications | List all applications |
| GET | /api/applications/{id} | Get one application |
| POST | /api/applications | Create an application |
| PUT | /api/applications/{id} | Update an application |
| DELETE | /api/applications/{id} | Delete an application |

## Running Locally

### Prerequisites
- Java 21
- Docker and Docker Compose
- Node.js and npm
- Maven

### 1. Start the database
From the `backend` folder:
```
docker compose up -d
```

### 2. Start the backend
From the `backend` folder:
```
mvn spring-boot:run
```
The API runs at http://localhost:8080

### 3. Start the frontend
From the `frontend` folder:
```
npm install
npm run dev
```
The app runs at http://localhost:5173

## What I Learned

- Coding isn't just "I have an idea, I go build it." You have to plan first and think through how you'll actually approach a problem before writing anything.
- I won't always get it right on the first try, and it's okay to ask for help or to review my code and find where I went wrong. Sometimes I was stuck for 30 minutes, only to find the whole problem was a single indentation error.
- Attention to detail matters. That indentation error taught me to slow down and look closely at the small things.
- Coding with intention. I shouldn't build something just because it seems cool; there should be a real reason behind it. Building with purpose is a better approach.
- How to set up a full development environment with Docker, Node, Java, and Maven. I also learned the importance of separating the backend from the frontend, which gave me more respect for backend work, it's more complex than I expected. Along the way I got better at Java, learned what a REST API is, and how to structure a database.

## Future Improvements

- Add the ability to edit applications from the UI (the backend already supports it)
- Add user authentication
- Deploy to AWS
- Add automated tests
