# TaskNest API

## Project Description
TaskNest is a To-Do List REST API developed using Node.js, Express.js and MongoDB.

It allows users to create, view, update and delete tasks.

## Technologies Used
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman

## Project Structure
```text
TaskNest_API/
├── models/
│   └── Task.js
├── .env
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation

1. Install project dependencies:

   `npm install`

2. Create a `.env` file in the project root.

3. Add your MongoDB connection string:

   `MONGO_URI=your_mongodb_connection_string`

4. Start the server:

   `node server.js`

The API runs on port 5000.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| POST | `/tasks` | Create a task |
| GET | `/tasks` | Get all tasks |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Task Fields
- `title`: Task title (String, required)
- `description`: Task description (String)
- `completed`: Task completion status (Boolean)

## API Testing
All four CRUD operations were tested successfully using Postman.

## Author
Niveda A