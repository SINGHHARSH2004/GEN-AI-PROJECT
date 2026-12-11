# GEN-AI-PROJECT — AI Interview Preparation Platform

A full-stack web application that analyzes a candidate's resume PDF, self-description, and target job description using Google Gemini (`@google/genai`) to generate and save a personalized interview preparation report—including a job title, match score, technical and behavioral questions with suggested answers, skill gaps, and a day-by-day preparation roadmap.

## Tech Stack

### Backend (`BACKEND/`)
- **Runtime & Framework:** Node.js, Express 5
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (`jsonwebtoken`) stored in HTTP-only cookies, `bcryptjs` password hashing, and token blacklisting on logout
- **AI & Validation:** `@google/genai` (`gemini-3.5-flash-lite`), `zod`, `zod-to-json-schema`
- **File Upload & Parsing:** `multer` (in-memory upload up to 3 MB), `pdf-parse`

### Frontend (`FRONTEND/`)
- **Framework:** React 19, React Router v8
- **Build Tool & Styling:** Vite, Sass (`sass`)
- **HTTP Client:** Axios

## Project Structure

```text
GEN-AI-PROJECT/
├── BACKEND/
│   ├── server.js
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── config/database.js
│       ├── controllers/
│       │   ├── auth.controller.js
│       │   └── interview.controller.js
│       ├── middlewares/
│       │   ├── auth.middleware.js
│       │   └── file.middleware.js
│       ├── models/
│       │   ├── InterviewReport.model.js
│       │   ├── blacklist.model.js
│       │   └── user.model.js
│       ├── routes/
│       │   ├── auth.routes.js
│       │   └── interview.routes.js
│       └── services/
│           └── ai.services.js
├── FRONTEND/
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── app.routes.jsx
│       ├── main.jsx
│       ├── style.scss
│       ├── style/button.scss
│       └── features/
│           ├── auth/
│           └── interview/
│               ├── hooks/useInterview.js
│               ├── interview.context.jsx
│               ├── pages/
│               └── services/interview.api.js
└── package.json
```

## Environment Variables

Create a `BACKEND/.env` file with the following variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_google_gemini_api_key
```

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/SINGHHARSH2004/GEN-AI-PROJECT.git
   cd GEN-AI-PROJECT
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd BACKEND && npm install
   cd ../FRONTEND && npm install
   ```

3. **Run the backend server** (starts on port `3000`)
   ```bash
   cd BACKEND
   npm run dev
   ```

4. **Run the frontend dev server** (starts on `http://localhost:5173`)
   ```bash
   cd FRONTEND
   npm run dev
   ```

## API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Authenticate user and set auth cookie |
| `GET` | `/api/auth/logout` | Public | Clear auth cookie and blacklist token |
| `GET` | `/api/auth/get-me` | Private | Fetch currently authenticated user |

### Interview Reports (`/api/interview`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/interview/` | Private | Upload a resume PDF (`resume`) along with `selfDescription` and `jobDescription` (`multipart/form-data`) to generate and save an AI interview report |
| `GET` | `/api/interview/` | Private | Fetch all saved interview reports for the currently authenticated user |
| `GET` | `/api/interview/report/:interviewId` | Private | Fetch a specific saved interview report by its ID |

## Frontend Routes

- `/register` — User registration page
- `/login` — User login page
- `/` — Protected interview plan builder (`Home`)
- `/interview/:interviewId` — Protected interview report & preparation roadmap viewer (`Interview`)
