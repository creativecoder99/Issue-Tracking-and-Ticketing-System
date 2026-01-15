# Issue Tracking System

A full-stack issue tracking and ticketing system built with MERN stack (MongoDB, Express, React, Node.js).

## Features

- **Authentication**: JWT-based auth with Login & Registration.
- **Roles**: Admin, Support, and User roles.
- **Dashboard**: View tickets with status/priority filters.
- **Tickets**: Create, View, Update (Status), and Delete tickets.
- **Comments**: Discussion on tickets.
- **Admin Panel**: Manage users and their roles.
- **Responsive Design**: Professional UI with clean styling.

## Tech Stack

- **Frontend**: React (Vite), React Router, Context API, CSS Variables.
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, Bcrypt.

## Setup Instructions

### Prerequisites
- Node.js installed.
- MongoDB installed and running locally on port 27017.

### Installation

1.  **Clone the repository** (if applicable).
2.  **Install Dependencies**:
    ```bash
    # Backend
    cd server
    npm install

    # Client
    cd ../client
    npm install
    ```
3.  **Environment Variables**:
    - Backend: `server/.env` is already configured with default values.
        ```
        PORT=5000
        MONGO_URI=mongodb://localhost:27017/issue_tracker_db
        JWT_SECRET=supersecretkey...
        ```

### Running the App

1.  **Seed Database** (Optional, creates Admin/Support/User accounts):
    ```bash
    cd server
    npm run seed
    ```

2.  **Start Backend**:
    ```bash
    cd server
    npm run dev
    ```
    Server runs on `http://localhost:5000`.

3.  **Start Frontend**:
    ```bash
    cd client
    npm run dev
    ```
    Client runs on `http://localhost:5173`.

### Default Credentials (from Seed)

- **Admin**: `admin@example.com` / `password123`
- **Support**: `support@example.com` / `password123`
- **User**: `user1@example.com` / `password123`

## Project Structure

- `client/src`: Frontend source code.
    - `api`: Axios services.
    - `components`: Reusable UI components.
    - `context`: State management.
    - `pages`: Application views.
- `server/src`: Backend source code.
    - `controllers`: Request handlers.
    - `models`: Database schemas.
    - `routes`: API endpoints.
    - `middlewares`: Auth and error handling.
