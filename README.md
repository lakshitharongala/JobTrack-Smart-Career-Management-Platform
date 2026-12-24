# 🚀 JobTrack – Smart Career Management Platform

![React](https://img.shields.io/badge/React.js-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Java](https://img.shields.io/badge/Java-17-orange?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-black?style=for-the-badge&logo=jsonwebtokens)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)
![Railway](https://img.shields.io/badge/Railway-131415?style=for-the-badge&logo=railway&logoColor=white)

JobTrack is a full-stack web application designed to help job seekers organize and manage their job search journey in one place. It allows users to track job applications, manage interviews, monitor progress, and stay organized throughout the recruitment process.

---

## 🌐 Live Demo

[![Live Demo](https://img.shields.io/badge/Live_Demo-Launch_JobTrack-success?style=for-the-badge&logo=googlechrome&logoColor=white)](https://jobtracksmartcareermanagement.netlify.app)

[JobTrack – Smart Career Management Platform](https://jobtracksmartcareermanagement.netlify.app)

---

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

---

## 🛠️ Technologies Used

### Frontend

![React](https://img.shields.io/badge/React.js-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

### Backend

![Java](https://img.shields.io/badge/Java-17-orange?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![Spring MVC](https://img.shields.io/badge/Spring_MVC-6DB33F?style=for-the-badge&logo=spring&logoColor=white)
![Spring Security](https://img.shields.io/badge/Spring_Security-6DB33F?style=for-the-badge&logo=springsecurity&logoColor=white)
![REST APIs](https://img.shields.io/badge/REST_APIs-Integration-02569B?style=for-the-badge)
![JWT](https://img.shields.io/badge/JWT-Authentication-black?style=for-the-badge&logo=jsonwebtokens)

### Database

![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

### Tools & Platforms

![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![MySQL Workbench](https://img.shields.io/badge/MySQL_Workbench-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Eclipse IDE](https://img.shields.io/badge/Eclipse_IDE-2C2255?style=for-the-badge&logo=eclipseide&logoColor=white)
![VS Code](https://img.shields.io/badge/Visual_Studio_Code-007ACC?style=for-the-badge)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)
![Maven](https://img.shields.io/badge/Apache_Maven-C71A36?style=for-the-badge&logo=apachemaven&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)

### Deployment & Hosting

![Netlify](https://img.shields.io/badge/Netlify-Frontend-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)
![Railway](https://img.shields.io/badge/Railway-Backend_and_Database-131415?style=for-the-badge&logo=railway&logoColor=white)

---

## 🏗️ Project Architecture

JobTrack follows a full-stack architecture:

1. React frontend handles the user interface.
2. REST APIs connect the frontend with the backend.
3. Spring Boot handles business logic and authentication.
4. MySQL stores user accounts and job application information.
5. JWT secures authenticated API requests.

```mermaid
flowchart TD
    A[User Browser] --> B[React Frontend]
    B --> C[REST APIs]
    C --> D[Spring Boot Backend]
    D --> E[Spring Security and JWT]
    D --> F[(MySQL Database)]
```

---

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

---

## 🗄️ Database

JobTrack uses MySQL to store:

- User account information
- Job application details
- Application statuses
- Interview information
- Follow-up information
- Preparation details

---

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

---

## 🔒 Security

- JWT-based authentication.
- Password hashing.
- Protected backend endpoints.
- Environment-based configuration for sensitive credentials.

---

## ☁️ Cloud Deployment

| Component | Platform | Technology |
|---|---|---|
| Frontend | Netlify | React.js, Vite |
| Backend | Railway | Java, Spring Boot |
| Database | Railway | MySQL |
| Version Control | GitHub | Git |

---

## 🎯 Project Objective

The objective of JobTrack is to simplify the job search process by providing a centralized platform where users can manage applications, prepare for interviews, and monitor their career progress efficiently.

---

## 👩‍💻 Developer

**Lakshitha Rongala**

Full Stack Developer | Java | React | Spring Boot | MySQL

[![GitHub](https://img.shields.io/badge/GitHub-Lakshitha_Rongala-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/lakshitharongala)

---

## ⭐ Support

If you find this project useful, consider giving the repository a star.

**JobTrack – Organize. Track. Achieve.**
