# PRODIGY_BD_01 – CRUD Users API

## 📌 Task Description
This project implements a RESTful API to perform basic CRUD (Create, Read, Update, Delete)
operations on a Users resource without using a database.
Data is stored temporarily in memory.

## 🛠️ Tech Stack
- Node.js
- Express.js
- UUID

## 📦 Features
- Create a user
- Get all users
- Get user by ID
- Update user details
- Delete a user
- Proper HTTP status codes
- Basic input validation

## 🧾 User Fields
- id (UUID)
- name (String)
- email (String)
- age (Number)

## 🚀 How to Run the Project

### Step 1: Install dependencies
```bash
npm install
Step 2: Start the server
bash
Copy code
node app.js
Server runs at:

arduino
Copy code
http://localhost:3000
🔍 API Endpoints
Method	Endpoint	Description
POST	/users	Create a user
GET	/users	Get all users
GET	/users/:id	Get user by ID
PUT	/users/:id	Update user
DELETE	/users/:id	Delete user

⚠️ Note
Data is stored in memory and will reset when the server restarts.

✅ Task Status
✔ REST API implemented
✔ CRUD operations working
✔ Ready for internship submission

yaml
Copy code

---

## 3️⃣ Steps to Push README.md (TASK 1)

📍 **Open terminal in `PRODIGY_BD_01` folder**

### 🔹 Step 1: Check status
```bash
git status
You should see:

makefile
Copy code
modified: README.md
🔹 Step 2: Add README
bash
Copy code
git add README.md
🔹 Step 3: Commit
bash
Copy code
git commit -m "Add README for PRODIGY_BD_01 CRUD Users API"
🔹 Step 4: Push
bash
Copy code
git push
