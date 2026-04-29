import { Hono } from 'hono';
import { postService } from '../services/post.service';

const postRoutes = new Hono();

// 1. Get all posts
postRoutes.get('/', async (c) => {
  const allPosts = await postService.getAllPosts();
  return c.json(allPosts);
});

// 2. Get a single post by ID
postRoutes.get('/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const post = await postService.getPostById(id);
  if (!post) return c.json({ error: "Post not found" }, 404);
  return c.json(post);
});

// 3. Create a new post
postRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const newPost = await postService.createPost(body);
  return c.json(newPost, 201);
});

// 4. Update an existing post (PATCH)
postRoutes.patch('/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const body = await c.req.json();
  try {
    const updatedPost = await postService.updatePost(id, body);
    if (!updatedPost) return c.json({ error: "Post not found" }, 404);
    return c.json(updatedPost);
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// 5. Delete a post
postRoutes.delete('/:id', async (c) => {
  const id = Number(c.req.param('id'));
  try {
    const deletedPost = await postService.deletePost(id);
    if (!deletedPost) return c.json({ error: "Post not found" }, 404);
    return c.json({ message: "Post deleted successfully", deletedPost });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// --- RELATIONSHIP REQUIREMENTS ---

// 6. Fetch posts for a specific user (Requirement: "Fetching posts for a specific user")
postRoutes.get('/user/:userId', async (c) => {
  const userId = Number(c.req.param('userId'));
  const posts = await postService.getPostsByUserId(userId);
  return c.json(posts);
});

// 7. Fetch comments for a specific post (Requirement: "Fetching comments for a specific post")
postRoutes.get('/:id/comments', async (c) => {
  const postId = Number(c.req.param('id'));
  const comments = await postService.getCommentsByPostId(postId);
  return c.json(comments);
});

export default postRoutes;