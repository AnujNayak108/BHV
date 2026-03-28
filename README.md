# Behavioral Health Vault (BHV) MVP

A minimal, full-stack web application for logging personal narratives, images, and emotions. Built with a Flask backend, a React/Tailwind frontend, and a local SQLite database.

## Architecture & Folder Structure

The application is cleanly separated into two main domains: 
- `backend/`: Python (Flask) API.
- `frontend/`: React + Vite SPA.

```text
trying again/
├── backend/                  # Flask REST API backend
│   ├── app.py                # Main application entry point & bindings
│   ├── config.py             # Environment configurations (SQLite, JWT keys)
│   ├── models.py             # SQLAlchemy definitions (User and Upload data mapping)
│   ├── requirements.txt      # Python dependencies
│   ├── routes/               # Blueprint directories
│   │   ├── auth_routes.py    # Login & Registration endpoints
│   │   └── upload_routes.py  # Image capture & tagging endpoints
│   └── uploads/              # Local storage for user image data
└── frontend/                 # React frontend client
    ├── package.json          # Node dependencies
    ├── src/
    │   ├── App.jsx           # Master route configuration & protected bounds
    │   ├── main.jsx          # React DOM mounting
    │   ├── index.css         # Tailwind directives & CSS base styles
    │   ├── components/ui/    # Reusable structural elements (Nav, standard Cards)
    │   ├── context/          # Global application state (Auth authentication wrapper)
    │   ├── pages/            # View-level components (Gallery, UploadForm, Auth screens)
    │   └── services/         # Axios api interceptors to pipe authorization tokens
    └── tailwind.config.js    # System style definitions
```

## Prerequisites

- [Python 3.8+](https://www.python.org/downloads/)
- [Node.js 18+](https://nodejs.org/)
- npm

## Setup Instructions

### 1. Backend Setup

Open a terminal and navigate to the `backend` directory:
```bash
cd backend
```

Create a virtual environment and activate it:
```bash
# On Windows
python -m venv venv
source venv/Scripts/activate  # or venv\Scripts\activate.bat in CMD

# On macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

Install the dependencies:
```bash
pip install -r requirements.txt
```

Run the Flask development server:
```bash
python app.py
```
The API will be available at `http://localhost:5000`. The SQLite database (`bhv.db`) will be automatically created upon the first run, and an `uploads/` folder will be created to store images locally.

### 2. Frontend Setup

Open a new terminal and navigate to the `frontend` directory:
```bash
cd frontend
```

Install the Node modules:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```
The frontend will be available at `http://localhost:5173`.

## Usage & Testing

1. Go to `http://localhost:5173`.
2. Click **Sign Up** to create an account. You can check the "Register as Admin" box if you wish to act as an administrator.
3. Once redirected to **Login**, enter your credentials.
4. Click **Upload** in the navigation bar to add a new memory (requires an image, title, and narrative).
5. View your entries on the homepage ("Your vault") and filter them by emotion or search by keyword.

## API Structure

- `POST /api/auth/register` - Register a new user (`email`, `password`, `is_admin`).
- `POST /api/auth/login` - Authenticate a user and return a JWT access token.
- `GET /api/auth/me` - Fetch the current authenticated user's profile.
- `GET /api/uploads` - Fetch all uploads. Users see only their own unless they are an admin, who can see all uploads. Query params: `search`, `emotion`.
- `POST /api/uploads` - Upload a new entry (Requires `multipart/form-data` with `image`, `title`, `narrative`, `emotion`).
- `DELETE /api/uploads/<id>` - Delete an upload.
