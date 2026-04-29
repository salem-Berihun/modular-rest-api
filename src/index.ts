import { Hono } from 'hono';
import userRoutes from './routes/user.routes';
import postRoutes from './routes/post.routes';
import commentRoutes from './routes/comment.routes';

// 1. You MUST define 'app' before you use it
const app = new Hono();

// 2. Now you can use 'app'
app.route('/users', userRoutes);
app.route('/posts', postRoutes);
app.route('/comments', commentRoutes);

console.log("🚀 Server running at http://localhost:3000");

export default {
  port: 3000,
  fetch: app.fetch,
};