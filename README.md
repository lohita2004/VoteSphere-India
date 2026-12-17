VoteSphere India 🇮🇳
Interactive Indian Election Explorer & Election Management Platform

VoteSphere India is a MERN-stack web application designed to explore Indian election information, political parties, candidates, states and constituencies through a modern interactive interface.

🚀 Features

Public Website
- Modern and responsive landing page.
- Interactive India map and state exploration.
- Candidate and political party information.
- State-wise election information.

Admin Dashboard
- Secure administrator login.
- Add, view, edit and delete candidate records.
- Political party management.
- State, election and constituency management.
- Backend-connected dynamic content.

Backend & Database
- REST APIs using Node.js and Express.js.
- MongoDB database integration.
- Administrator authentication.
- CRUD operations for application records.

AWS Integration
- AWS S3 integration for image storage.
- AWS EC2 instance setup for server hosting preparation.

🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js |
| API Framework | Express.js |
| Database | MongoDB |
| Cloud Storage | AWS S3 |
| Cloud Server | AWS EC2 |
| Frontend Hosting Target | Vercel |
| Version Control | Git & GitHub |

📁 Project Structure

```text
VoteSphere-India/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│
├── SCREENSHOT/
├── package.json
├── package-lock.json
└── README.md
```

⚙️ Installation and Setup

1. Clone the repository

bash
git clone https://github.com/lohita2004/VoteSphere-India.git
cd VoteSphere-India

2. Install backend dependencies

bash
cd backend
npm install

5. Start the frontend

npm run dev

Open the local URL displayed by Vite in your browser.

☁️ Cloud Architecture

React provides the user interface.

Node.js and Express.js handle API requests.

MongoDB stores application records.

AWS S3 is used for image storage.

AWS EC2 is prepared as the backend hosting environment.

Vercel is the planned frontend hosting platform.

🔐 Security

Keep credentials and environment variables private.

Do not upload .env files, AWS access keys or private key files to GitHub.

Use secure access methods for private S3 objects.

Restrict administrator operations to authorized users.

📸 Screenshots

Application screenshots are available in the SCREENSHOT folder.

🚧 Deployment Status

The source code has been uploaded to GitHub. EC2 instance setup is complete and running. Production deployment through aaPanel and Vercel requires completion and verification.

👩‍💻 Developer

Lohita Sruti J C

Project: VoteSphere India
Domain: Full Stack Web Development

📄 License

This project is developed for educational and demonstration purposes.
