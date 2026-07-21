# Library Management System

A full-stack **Library Management System** built with **React.js**, **Material UI**, **Django**, and **Django REST Framework**. The system helps library administrators manage books, students, issued books, authentication, and password reset workflows through a clean dashboard interface.

---

## Overview

This project is designed as a professional portfolio-level full-stack web application. It includes a React frontend dashboard and a Django REST Framework backend API. Admin users can log in, manage books and students, issue books to students, view assigned books, and use password reset functionality.

---

## Key Features

### Authentication

- Admin login with JWT authentication
- Protected dashboard routes
- Access token handling on the frontend
- Logout flow with token cleanup
- Forgot password and reset password screens

### Book Management

- Add new books
- Upload book cover images
- View paginated book list
- Search books by name, author, or ISBN
- Edit book details
- Delete books

### Student Management

- Add new students
- View paginated student list
- Search students by name, ID, phone number, or class
- Edit student details
- Delete student records

### Issue Book Management

- Issue a book to a student
- Select book and student from dropdowns
- Set expected return date
- View all issued books

### User Interface

- Responsive dashboard layout
- Sidebar and top navigation bar
- Material UI based components
- Loading states and toast notifications
- Mobile-friendly forms and tables

---

## Tech Stack

### Frontend

- React.js
- Vite
- Material UI
- React Router DOM
- Axios
- React Toastify

### Backend

- Python
- Django
- Django REST Framework
- Simple JWT
- SQLite database
- Django CORS Headers
- Pillow for image uploads

---

## Project Structure

```text
Library Management System/
├── backend/
│   ├── accounts/          # Custom user model, JWT auth, password reset
│   ├── books/             # Book model, serializers, views, pagination
│   ├── students/          # Student model, serializers, views, pagination
│   ├── IssueBook/         # Book issue records and related APIs
│   ├── backend/           # Django project settings and root URLs
│   ├── media/             # Uploaded book images in development
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/    # Login, sidebar, top bar, protected route
│   │   ├── layout/        # Main dashboard layout
│   │   ├── pages/         # Book, student, and issue-book pages
│   │   ├── utils/         # Axios instance
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## Backend Setup

Open a terminal in the project root and move into the backend folder:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

On Windows:

```bash
venv\Scripts\activate
```

On macOS/Linux:

```bash
source venv/bin/activate
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

Run migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

Create a superuser:

```bash
python manage.py createsuperuser
```

Run the Django development server:

```bash
python manage.py runserver
```



## Frontend Setup

Open another terminal and move into the frontend folder:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Run the React development server:

```bash
npm run dev
```