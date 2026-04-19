# YouTube Clone Backend (Node.js, Express, MongoDB)

GitHub Repository:
https://github.com/kamalesh6196/Youtube_clone_mern_backend.git

## Overview

This is the backend of the YouTube Clone project built using Node.js, Express, and MongoDB.

It provides REST APIs for authentication, channel management, video management, likes/dislikes, and comments.

JWT authentication is used to protect routes.

---

## Features

### Authentication APIs
- Register user
- Login user
- JWT token generation
- Protected routes

### Channel APIs
- Create channel
- Get channel details
- Fetch videos belonging to channel

### Video APIs
- Add video
- Get all videos
- Get single video
- Like video
- Dislike video

### Comment APIs
- Add comment
- Get comments
- Edit comment
- Delete comment

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- dotenv
- CORS

---

## Installation

1. Open terminal

2. Navigate to backend folder

3. Install dependencies

4. Create .env file

5. Start backend server - npm start
 
   Backend runs on: http://localhost:5000

---

## Environment Variables (.env)

Create file: backend/.env

Add : PORT=5000
      MONGO_URL=mongodb://127.0.0.1:27017/youtube_clone
      JWT_SECRET=secret123

If using MongoDB Atlas:

MONGO_URL=your_mongodb_atlas_connection_string

---

## API Endpoints

### Auth
POST /auth/register
POST /auth/login

### Channel
POST /channel/create
GET /channel/:id

### Videos
POST /videos/create
GET /videos
GET /videos/:id
PATCH /videos/like/:id
PATCH /videos/dislike/:id

### Comments
POST /comments/create
GET /comments/:videoId
PUT /comments/:id
DELETE /comments/:id

---

## Database Collections

users
videos
channels
comments





