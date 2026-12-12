# JobTrack – Smart Career Management Platform

JobTrack is a full-stack web application designed to help job seekers organize and manage their job search journey in one place. It allows users to track job applications, manage interviews, monitor progress, and stay organized throughout the recruitment process.

## 🌐 Live Demo

[JobTrack – Smart Career Management Platform](https://jobtracksmartcareermanagement.netlify.app)

## ✨ Features

- **User Authentication:** Secure user registration and login using JWT authentication.
- **Dashboard:** View an overview of job search activities and application progress.
- **Job Applications:** Add, view, update, and manage job applications.
- **Interview Management:** Track interview schedules, rounds, notes, and preparation.
- **Analytics:** Monitor application statistics and job search progress.
- **Application Status:** Organize applications based on their current status.
- **Profile Management:** Manage personal profile information.
- **Notifications:** Stay informed about application updates.
- **Application Documents:** Manage relevant application documents.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript (ES6+)
- Vite
- HTML5
- CSS3

### Backend
- Java
- Spring Boot
- Spring MVC
- Spring Security
- REST APIs
- JWT Authentication

### Database
- MySQL

### Tools & Platforms
- Git and GitHub
- MySQL Workbench
- Eclipse IDE
- Visual Studio Code
- Postman
- Netlify
- Railway

## 🏗️ Project Architecture

JobTrack follows a full-stack architecture:

1. React frontend handles the user interface.
2. REST APIs connect the frontend with the backend.
3. Spring Boot handles business logic and authentication.
4. MySQL stores user accounts and job application information.
5. JWT secures authenticated API requests.

## 🚀 Run Locally

### Prerequisites

- Node.js and npm
- Java 17
- Maven
- MySQL

### 1. Clone the Repository

```bash
git clone https://github.com/lakshitharongala/JobTrack-Smart-Career-Management-Platform.git
cd JobTrack-Smart-Career-Management-Platform
```

### 2. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at:

`http://localhost:5173`

### 3. Configure the Backend

Configure your MySQL database and backend environment variables.

Set the following configuration values securely:

- Database URL
- Database username
- Database password
- JWT secret
- JWT expiration

Do not commit real passwords, JWT secrets, or other credentials to GitHub.

### 4. Run the Backend

From the backend project directory:

```bash
mvn spring-boot:run
```

The backend runs on port `8084` by default.

## 🗄️ Database

JobTrack uses MySQL to store:

- User account information
- Job application details
- Application statuses
- Interview information
- Follow-up information
- Preparation details

## 📁 Project Structure

```text
JobTrack-Smart-Career-Management-Platform/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── src/
│   └── main/
│       ├── java/
│       └── resources/
│
├── pom.xml
└── README.md
```

## 🔒 Security

- JWT-based authentication.
- Password hashing.
- Protected backend endpoints.
- Environment-based configuration for sensitive credentials.

## 🎯 Project Objective

The objective of JobTrack is to simplify the job search process by providing a centralized platform where users can manage applications, prepare for interviews, and monitor their career progress efficiently.
