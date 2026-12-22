
# User Authentication API

## Description
A REST API built using Node.js, Express.js, and MongoDB.

## Features
- User Registration
- User Login
- Password Hashing using bcryptjs
- JWT Authentication
- Duplicate Email Validation
- Invalid Login Validation

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token
- dotenv

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login existing user |

## How to Run

1. Install dependencies:
   npm install

2. Configure the .env file with your MongoDB connection string and JWT secret.

3. Start the server:
   node server.js

Server runs on port 5001.
