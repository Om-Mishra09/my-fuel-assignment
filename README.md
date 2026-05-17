# ⛽ FuelFlow - Order Management System

A full-stack, role-based Fuel Order Management System built to streamline the process of requesting and tracking fuel deliveries. 

### 🚀 Live Demo
* **Frontend Application:** https://my-fuel-assignment.vercel.app/
* **Backend API:** Hosted on Render (Spin-up might take 30s on first load)

---

## 👨‍💻 Note for Reviewers (Admin Access)
To save you time evaluating the operational and admin dashboards, you do not need to configure your own database. 

Simply click the **"Login as Demo Admin"** button on the Login page. This will automatically authenticate you with a pre-configured Admin account so you can instantly view and manage all system orders.

---

## ✨ Key Features
* **Role-Based Access Control (RBAC):** Distinct dashboards and routing for `USER` and `ADMIN` roles.
* **Secure Authentication:** JWT-based stateless authentication with secure cookie handling and Bcrypt password hashing.
* **Order Tracking:** Users can easily place fuel orders (selecting fuel type, quantity, and preferred time) and track their real-time status.
* **Operational Dashboard:** Admins can view all incoming orders, filter by status, and update delivery states (`PENDING`, `DISPATCHED`, `DELIVERED`).
* **Cloud Database:** Fully managed PostgreSQL database hosted on Neon.

## 🛠️ Tech Stack
**Frontend:**
* React (Vite)
* Tailwind CSS v4
* React Router
* Axios (Centralized interceptors for JWT injection)

**Backend:**
* Node.js & Express.js
* Prisma ORM
* PostgreSQL (Neon)
* JSON Web Tokens (JWT) & Bcrypt

---
