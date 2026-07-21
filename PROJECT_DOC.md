# Executive Summary
The deep-vision-insights project is designed to unlock deep learning trends in machine vision with interactive forecasts, size analysis, and market insights. The project utilizes a FastAPI backend, a React frontend, and Tailwind CSS for styling. This document provides a comprehensive overview of the project's architecture, technical details, and instructions for running the application locally.

# Architecture Overview
The project consists of two main components: the FastAPI backend and the React frontend.

## Backend
The FastAPI backend is responsible for handling API requests, storing data in-memory, and providing data to the frontend. The backend uses a global Python list to store data, which is appended to on POST requests and retrieved on GET requests. The backend also includes a `POST /reset` endpoint to clear the in-memory data store.

## Frontend
The React frontend is a single-page application that interacts with the backend API to retrieve and submit data. The frontend uses functional components and hooks to render a sleek and modern user interface. The application includes dynamic interactive forms, real-time status indicators, and custom metrics visualizers.

# Mermaid Flow Diagram
```mermaid
graph LR
    A[User Request] -->|Submit Data| B[React Frontend]
    B -->|POST /data| C[FastAPI Backend]
    C -->|Store Data| D[In-Memory Data Store]
    D -->|Retrieve Data| C
    C -->|GET /data| B
    B -->|Render Data| A
    A -->|Reset Data| C
    C -->|Clear Data| D
```

# API Contracts
The FastAPI backend provides the following API endpoints:

* `POST /data`: Submit data to the in-memory data store
* `GET /data`: Retrieve data from the in-memory data store
* `POST /reset`: Clear the in-memory data store

# Frontend Component Architecture
The React frontend consists of the following components:

* `App`: The main application component
* `Form`: A dynamic interactive form for submitting data
* `StatusIndicator`: A real-time status indicator for displaying data
* `MetricsVisualizer`: A custom metrics visualizer for displaying data

# Automated Testing Setup
The project uses Pytest for automated testing. The tests are located in the `backend/test_app.py` file and cover the following scenarios:

* Successful API calls
* Validation errors
* In-memory state modifications

# Step-by-Step Local Running Instructions
To run the application locally, follow these steps:

1. Install backend packages: `pip install -r requirements.txt`
2. Start the backend: `uvicorn backend.app:app --reload --port 8000`
3. Setup and start the frontend: `cd frontend && npm install && npm run dev`
4. Open a web browser and navigate to `http://localhost:5173`

Note: CORS allows local communication between the frontend and backend by enabling cross-origin resource sharing. This allows the frontend to make requests to the backend API despite being hosted on different ports.