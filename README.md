# Smart CRM Lead Management System

A complete full-stack SaaS CRM designed to help businesses manage leads, customer interactions, follow-ups, sales pipelines, and team performance.

## Tech Stack
- **Frontend**: Next.js 15, React, Tailwind CSS, ShadCN UI, Recharts
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Deployment**: Docker Compose

## Features
- Premium SaaS Dashboard UI
- Kanban Sales Pipeline (Drag & Drop ready UI)
- Role-based Authentication (Admin, Manager, Executive)
- Lead Management (CRUD, Scoring, Status)
- Clean, responsive design modeled after enterprise solutions like HubSpot and Salesforce.

## Getting Started Locally

### Prerequisites
- Node.js (v18+)
- MongoDB (or run via Docker)
- Docker Desktop (Optional, for containerized run)

### Running Without Docker
1. **Backend**:
   ```bash
   cd backend
   npm install
   node server.js
   ```
2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Open `http://localhost:3000`

### Running With Docker Compose
```bash
docker-compose up --build
```
This will start MongoDB, the Node Backend on port 5000, and Next.js Frontend on port 3000.

## Next Steps
- Integrate real-time API calls from the Next.js frontend to the Express backend.
- Implement React DnD for the Kanban board drag-and-drop mechanics.
- Add advanced AI-based scoring using OpenAI API (Predictive lead scoring).
