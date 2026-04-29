import { Hono } from 'hono';
import { commentService } from '../services/comment.service';

const commentRoutes = new Hono();

// Add this GET route
commentRoutes.get('/', async (c) => {
  const allComments = await commentService.getAllComments();
  return c.json(allComments);
});

commentRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const newComment = await commentService.createComment(body);
  return c.json(newComment, 201);
});

export default commentRoutes;