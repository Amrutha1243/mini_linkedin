# Mini LinkedIn - MERN Stack Social Platform

A mini version of LinkedIn built using the MERN (MongoDB, Express, React, Node.js) stack. Users can register, log in, create/edit/delete posts, like/comment on others' posts, and view profiles — just like a community social platform.

---

## 🔗 Live Links

- **Frontend (Vercel)**: https://mini-linkedin-4zon-3ikqyy46b-sunkara-amrutha-varshinis-projects.vercel.app/
- **Backend (Render)**: https://mini-linkedin-1-78xx.onrender.com



---

## 🚀 Features

- 🔐 User Authentication (JWT)
- 📝 Create, Edit, Delete Posts
- ❤️ Like & 💬 Comment System
- 👤 View & Edit User Profiles
- 📸 Media Upload (optional)
- 📱 Fully Responsive Design (LinkedIn-style)

---

## 🛠️ Tech Stack

**Frontend**
- React
- Axios
- Context API
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JSON Web Token (JWT)
- bcrypt

---

## ⚙️ Setup Instructions (Local)

### 1. Clone the Repository

```bash
git clone https://github.com/Amrutha1243/mini_linkedin.git
cd mini_linkedin
### 2. Setup Backend
bash
Copy
Edit
cd backend
npm install
# Create .env file and add:
# MONGO_URI = your-mongodb-url
# JWT_SECRET = your-secret-key
# PORT = 5000

npm start
3. Setup Frontend
bash
Copy
Edit
cd ../frontend
npm install
npm start
Now open http://localhost:3000 to view in browser.

🧪 API Endpoints
Auth Routes
POST /api/users/register – Register user

POST /api/users/login – Login user

GET /api/users/profile – Get logged-in user

Post Routes
POST /api/posts – Create post

GET /api/posts – Get all posts

PUT /api/posts/:id/like – Like post

POST /api/posts/:id/comment – Comment on post

📸 Screenshots
<img width="1890" height="923" alt="image" src="https://github.com/user-attachments/assets/4407657c-e967-4e8b-ae3e-610e15cce702" />
<img width="1919" height="494" alt="image" src="https://github.com/user-attachments/assets/a551aa54-5a63-4ed9-916e-b09165a40b91" />
<img width="1892" height="736" alt="image" src="https://github.com/user-attachments/assets/c0ab69c6-eb63-41e3-ba49-6d07148f4f78" />




📄 License
This project is licensed under the MIT License.

🙋‍♀️ Author
Amrutha Varshini Sunkara

GitHub: @Amrutha1243

Email: amruthasunkara455@gmail.com

yaml
Copy
Edit

