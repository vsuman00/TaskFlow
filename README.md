# TaskFlow

> **Organize your work, beautifully.**

TaskFlow is a modern, full-stack task management application designed for professionals who value both productivity and aesthetics. Built with a robust **Node.js/Express** backend and a dynamic **Next.js 15** frontend, it offers a seamless experience for managing tasks with style.

## 🚀 Features

- **🔐 Secure Authentication**: Robust JWT-based authentication system with encrypted passwords and secure session management.
- **⚡ Real-time Updates**: Instant interactions and status updates.
- **🎨 Premium Aesthetics**: A carefully crafted dark-themed UI featuring glassmorphism, smooth transitions, and a custom design system using Clash Display and Satoshi fonts.
- **📱 Fully Responsive**: Optimized experience across all devices, from desktop to mobile.
- **📝 Comprehensive Task Management**:
  - Create, read, update, and delete tasks.
  - Filter tasks by status, priority, or category.
  - Search functionality for quick access.
- **🛡️ Type-Safe**: Enterprise-grade type safety with TypeScript across the full stack.

## 🛠️ Tech Stack

### Frontend

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS, CSS Modules
- **State Management**: React Context API
- **HTTP Client**: Axios

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Authentication**: JSON Web Tokens (JWT), bcryptjs

## 🏁 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (Local instance or Atlas connection string)
- **npm** or **yarn**

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/yourusername/taskflow.git
    cd taskflow
    ```

2.  **Install Backend Dependencies**

    ```bash
    cd backend
    npm install
    ```

3.  **Install Frontend Dependencies**
    ```bash
    cd ../frontend
    npm install
    ```

### Configuration

1.  **Backend Setup**
    Create a `.env` file in the `backend` directory:

    ```env
    PORT=5001
    MONGODB_URI=mongodb://localhost:27017/taskflow
    JWT_SECRET=your_secure_random_string
    JWT_EXPIRES_IN=7d
    ```

2.  **Frontend Setup**
    Create a `.env.local` file in the `frontend` directory:
    ```env
    NEXT_PUBLIC_API_URL=http://localhost:5000/api
    ```

### Running the Application

To run both services concurrently, open two terminal windows:

**Terminal 1 (Backend):**

```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**

```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:3000` and the backend API at `http://localhost:5001`.

## 📚 API Documentation

### Auth

- `POST /api/auth/register` - Create a new account
- `POST /api/auth/login` - Sign into existing account

### Users

- `GET /api/user/profile` - Get current user details
- `PUT /api/user/profile` - Update user profile

### Tasks

- `GET /api/tasks` - Retrieve all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Remove a task
