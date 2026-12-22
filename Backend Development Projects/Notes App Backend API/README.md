# Notes App Backend

## Project Description
A REST API backend for a Notes Application with user authentication and note management.

## Features
- User Registration
- User Login
- Password Hashing using bcryptjs
- JWT Authentication
- Create Notes
- View All Notes
- View Single Note
- Update Notes
- Delete Notes
- Protected Routes

## Technologies Used
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- Postman

## Installation

1. Install dependencies:

   npm.cmd install

2. Create a `.env` file in the project root:

   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   PORT=5002

3. Start the server:

   node server.js

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Home route |
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| POST | /api/notes | Create note |
| GET | /api/notes | Get all notes |
| GET | /api/notes/:id | Get single note |
| PUT | /api/notes/:id | Update note |
| DELETE | /api/notes/:id | Delete note |

## Authentication
For protected Notes API endpoints, select Authorization in Postman and choose Bearer Token. Enter the JWT token received after login.

## Screenshots
The screenshots folder contains Postman testing evidence for the API endpoints.
