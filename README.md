# 🚀 GitHub Clone Backend

A scalable backend API for a GitHub-like platform built with **Node.js, Express, and MongoDB**.
Handles authentication, repositories, issues, and user management.

---

## 🛠 Tech Stack

* Node.js
* Express.js
* MongoDB (Native Driver)
* JWT Authentication
* bcryptjs
* AWS EC2 (Deployment)

---

## 📁 Project Structure

```
backend/
│── controllers/
│── models/
│── routes/
│── middleware/
│── config/
│── index.js
│── package.json
│── .env
```

---

## ⚙️ Environment Variables

Create a `.env` file:

```
PORT=3000
MONGODB_URI=your_mongodb_connection
JWT_SECRET_KEY=your_secret_key
```

---

## ▶️ Run Locally

```
npm install
npm start
```

Server runs on:

```
http://localhost:3000
```

---

## 🌐 API Endpoints

### 🔐 Auth

* POST `/signup`
* POST `/login`

### 👤 User

* GET `/userProfile/:id`
* PUT `/updateProfile/:id`
* DELETE `/deleteProfile/:id`

### 📦 Repo

* GET `/repo/all`
* GET `/repo/user/:id`
* POST `/repo/create`

---

## 🚀 Deployment (EC2)

### 1. SSH into EC2

```
ssh -i your-key.pem ec2-user@your-ip
```

### 2. Install dependencies

```
sudo yum install git -y
git clone your-repo
cd backend
npm install
```

### 3. Run server

```
node index.js
```

---

## 🔒 Production Setup (Recommended)

* Use **PM2**:

```
npm install -g pm2
pm2 start index.js
```

* Setup **NGINX + HTTPS**
* Open ports: `80`, `443`, `3000`

---

## ⚠️ Important Notes

* Never push `.env`
* Do not upload `node_modules`
* Enable CORS in backend

---

## 📌 Author

**Md Abdul Razique**
