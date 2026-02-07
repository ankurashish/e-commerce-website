# 🛒 Full-Stack Mini E-Commerce (Next.js + Node + Docker)

A containerized full-stack mini e-commerce module built to demonstrate clean architecture, API design, state management, and reproducible development environments using Docker.

Originally created as a structured development exercise, this project is maintained as a personal full-stack reference implementation for building scalable product + cart systems.

---

## 🚀 Tech Stack

Frontend: Next.js 14 (App Router)  
Backend: Node.js + Express  
State Management: React Context API  
Styling: CSS Modules  
Data: In-memory store  
DevOps: Docker + Docker Compose  

---

## ✨ Features

- Product listing page  
- Add to cart  
- Cart page with quantity update  
- Remove items  
- Total calculation  
- Loading & error states  
- Responsive layout  
- Clean folder structure  
- Dockerized full stack  

---

## 📁 Project Structure

e-commerce-website/
- backend/
- frontend/
- docker-compose.yml
- README.md

---

## 🐳 Run with Docker

docker compose up --build

Frontend → http://localhost:3000  
Backend → http://localhost:4000  

To stop:
docker compose down

---

## 💻 Run Locally Without Docker

Backend:
cd backend  
npm install  
npm run dev  

Frontend:
cd frontend  
npm install  
npm run dev  

---

## 🔌 API Endpoints

GET /products  
GET /cart  
POST /cart  
PATCH /cart/:id  
DELETE /cart/:id  

---

## 🎯 Purpose

This project demonstrates:
- Full-stack development  
- API design  
- State management  
- Docker containerization  
- Clean architecture  

It serves as a base for scalable e-commerce systems.

---

## 👨‍💻 Author

Ankur Ashish  
Full-stack developer

---

## ⭐ Quick Start

git clone <repo>  
docker compose up --build  

Open http://localhost:3000
