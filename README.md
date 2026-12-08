# Local Tourism Information Portal
MERN: React, Vite, Tailwind, Express, MongoDB, JWT.

## Run (Node 18+, MongoDB)
    cd backend
    npm install
    cp .env.example .env   (Windows: copy) then edit JWT_SECRET
    npm run seed
    npm run dev

    cd frontend   (second terminal)
    npm install
    npm run dev    -> http://localhost:5173

## API (/api)
POST auth/register, auth/login; GET destinations, destinations/:id; GET/POST favorites; DELETE favorites/:id

## Pending modules
Reviews, trip planner, user dashboard, admin panel, categories CRUD, images, pagination.
