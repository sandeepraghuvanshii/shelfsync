# ShelfSync 📚

A Book Management REST API built with **Node.js**, **Express.js**, and **MongoDB**.

Users can register, login, and manage their personal book collection.

## Features

* User Authentication (JWT + Cookies)
* Register User
* Login User
* Get Logged-in User
* Add Book
* Get User Books
* Delete Book
* Protected Routes

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs
* cookie-parser
* dotenv

## Project Structure

```txt
src/
├── controller/
├── middlewares/
├── models/
├── routes/
server.js
```

## Installation

Clone repository:

```bash
git clone https://github.com/sandeepraghuvanshii/ShelfSync.git
cd ShelfSync
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Run project:

```bash
npm run dev
```

or

```bash
nodemon server.js
```

## API Endpoints

### Auth Routes

#### Register User

```http
POST /api/auth/register
```

Body:

```json
{
  "username": "alex",
  "email": "alex@gmail.com",
  "password": "123456"
}
```

#### Login User

```http
POST /api/auth/login
```

#### Get Logged In User

```http
GET /api/auth/get-me
```

### Book Routes

#### Add Book

```http
POST /api/user/book
```

Body:

```json
{
  "title": "Atomic Habits",
  "author": "James Clear"
}
```

#### Get User Books

```http
GET /api/user/books
```

#### Delete Book

```http
DELETE /api/user/book/:id
```

## Author

Alex Carter
