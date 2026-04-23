# Nusaik Portfolio Website - MongoDB Atlas Version

This version includes:
- React + Vite frontend
- Dark futuristic 3D animated portfolio design
- Express backend
- MongoDB Atlas connection with Mongoose
- Postman collection for testing API routes

## FILE SAVE ORDER IN VS CODE

Follow this exact order.

### 1) Extract the project zip
Open the project folder in VS Code.

### 2) Backend first
Go to `backend/` and save/create these files in this order:

1. `backend/package.json`
2. `backend/.env`
3. `backend/src/models/Message.js`
4. `backend/src/server.js`

### 3) Frontend next
Frontend is already ready. If you want to customize details, edit:

1. `frontend/src/App.jsx`
2. `frontend/src/index.css`
3. `frontend/public/resume-placeholder.pdf`

### 4) Postman file
Import this file into Postman:

`postman/Portfolio-Backend-Atlas.postman_collection.json`

---

## STEP BY STEP RUN ORDER

### STEP 1 - install backend packages
```bash
cd backend
npm install
```

### STEP 2 - create backend `.env`
Create `backend/.env` and paste:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
ADMIN_KEY=mysecretkey123
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/nusaik_portfolio?retryWrites=true&w=majority&appName=Cluster0
```

### STEP 3 - run backend
```bash
npm run dev
```

If successful, terminal should show:
- `MongoDB Atlas connected successfully`
- `Server running on http://localhost:5000`

### STEP 4 - install frontend packages
Open second terminal:
```bash
cd frontend
npm install
npm run dev
```

### STEP 5 - open website
Open:
- `http://localhost:5173`

---

## POSTMAN TEST ORDER

### 1. Health Check
`GET http://localhost:5000/api/health`

### 2. Send Contact Message
`POST http://localhost:5000/api/contact`

Body:
```json
{
  "name": "Nusaik Ahamath",
  "email": "nusaik@example.com",
  "subject": "Internship Opportunity",
  "message": "Hello, I saw your portfolio website and I would like to connect with you."
}
```

### 3. View Stored Messages
`GET http://localhost:5000/api/messages?key=mysecretkey123`

---

## FRONTEND PERSONALIZATION

Edit `frontend/src/App.jsx` and change:
- full name
- email
- phone
- GitHub URL
- LinkedIn URL
- project titles
- project links
- certificates
- skills

Replace `frontend/public/resume-placeholder.pdf` with your real CV.
