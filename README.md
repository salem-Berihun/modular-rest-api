# Modular REST API with Hono & Drizzle

A production-ready modular API built using **Bun**, **Hono**, and **Drizzle ORM**. This project demonstrates a clear separation of concerns by utilizing a dedicated service layer and modular routing.

## 🚀 Requirements Met

### 1. Modular Routing
- Route handlers are separated into logic-based modules (e.g., `post.router.ts`).
- Clean integration into the main application entry point.

### 2. Database Design & Relationships
- Relational schema implemented for **Users**, **Posts**, and **Comments**.
- **One-to-Many**: User has many Posts.
- **One-to-Many**: Post has many Comments.
- Integrity enforced via Drizzle ORM foreign keys.

### 3. Service Layer Abstraction
- Database interactions are abstracted into a `service` layer (e.g., `post.service.ts`).
- Route handlers remain thin, focusing only on HTTP request/response.

### 4. API Functionality
- Full CRUD for Posts (Create, Read, Update, Delete).
- **Relational Fetching**: 
    - `GET /posts/user/:userId` (Fetch all posts by a specific user).
    - `GET /posts/:id/comments` (Fetch all comments for a specific post).

## 🛠️ Setup
1. Install dependencies:
   ```bash
   bun install