📝 Task Manager
A full-stack Task Management App built with Node.js, Express, PostgreSQL, and vanilla JavaScript. Fully containerized with Docker and orchestrated via Docker Compose for easy deployment.
🚀 Features
•	✅ Create, view, update, and delete tasks
•	⚙️ RESTful backend API built with Express
•	🖥️ Frontend served via Express with dynamic API config
•	🗄️ PostgreSQL database integration
•	🐳 Fully containerized (frontend + backend + database)
•	🧩 One-command startup using Docker Compose
🧱 Tech Stack
Frontend: HTML, CSS, JavaScript
Backend: Node.js, Express
Database: PostgreSQL
DevOps: Docker, Docker Compose
📦 Project Structure

task-manager/
├── backend/         # Express API (task CRUD logic)
├── frontend/        # Static UI + Express server
├── docker-compose.yml
├── README.md

🐳 Docker Setup
1. Clone the repo:
•	git clone https://github.com/vxsangwan/task-manager.git
cd task-manager
2. Run the app (all containers):
•	docker-compose up
Frontend: http://localhost:8080
Backend API: http://localhost:3000/tasks
3. Stop the app:
•	docker-compose down
🛠️ API Endpoints
GET /tasks - List all tasks
POST /tasks - Create a new task
PATCH /tasks/:id - Update task status
DELETE /tasks/:id - Delete a task
🧪 Local Development (without Docker)
Backend:
cd backend
npm install
npm run dev
Frontend:
cd frontend
npm install
npm start
🧰 Environment Variables
Backend:

DB_HOST=db
DB_PORT=5432
DB_USER=taskuser
DB_PASSWORD=taskpass
DB_NAME=taskdb

Frontend:

API_BASE=http://api:3000

📤 Deployment
You can push your Docker images to Docker Hub:

docker push vxsangwan/task-api:latest
docker push vxsangwan/task-frontend:latest

Or share your full stack via:

docker-compose up
🙌 Author
Vivek Sangwan
Docker Hub: https://hub.docker.com/u/vxsangwan
GitHub: https://github.com/vxsangwan
📄 License
MIT
