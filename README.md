# deep-vision-insights
Unlock deep learning trends in machine vision with interactive forecasts, size analysis, and market insights

## Project Overview
This project utilizes FastAPI, Python, React (Vite), and TailwindCSS to provide a comprehensive platform for analyzing and forecasting deep learning trends in machine vision.

## Project Flow Diagram
```mermaid
graph LR
    A[User Request] -->|Submit Data| B[React Frontend]
    B -->|Fetch Data| C[FastAPI Backend]
    C -->|Validate Data| D[In-Memory Data Store]
    D -->|Update Cache| E[Cache]
    E -->|Return Data| B
    B -->|Render Data| F[User Interface]
    F -->|Display Insights| A
    C -->|Reset State| D
    D -->|Clear Cache| E
```

## Running the Project
### Backend
1. Install required packages: `pip install -r requirements.txt`
2. Start the backend: `uvicorn backend.app:app --reload --port 8000`

### Frontend
1. Navigate to the frontend directory: `cd frontend`
2. Install required packages: `npm install`
3. Start the frontend: `npm run dev`

### CORS Configuration
The FastAPI backend is configured to allow CORS requests from the React frontend, enabling local communication between the two. This allows the frontend to send requests to the backend and receive responses without being blocked by same-origin policy restrictions.

## Project Structure
* `backend/`: FastAPI backend application
* `frontend/`: React (Vite) frontend application
* `README.md`: Project documentation and instructions
* `PROJECT_DOC.md`: Comprehensive technical documentation

## Technical Details
* FastAPI: `uvicorn backend.app:app --reload --port 8000`
* React (Vite): `npm run dev`
* TailwindCSS: Included in `frontend/` for styling and layout
* In-Memory Data Store: Utilized in `backend/` for storing and retrieving data

## Contributing
Contributions are welcome! Please submit a pull request with your changes and a brief description of the updates. Ensure that all tests pass and the project remains functional after your changes.