import { Hono } from 'hono';
import { userService } from '../services/user.service';

const userRoutes = new Hono();

userRoutes.get('/', async (c) => {
  const users = await userService.getAllUsers();
  return c.json(users);
});

userRoutes.post('/', async (c) => {
  const body = await c.req.json();
  
  if (!body.name || !body.email) {
    return c.json({ error: "Name and Email are required" }, 400);
  }

  try {
    const newUser = await userService.createUser(body);
    return c.json(newUser, 201);
  } catch (err) {
    return c.json({ error: "User already exists" }, 400);
  }
});

// THIS LINE IS LIKELY MISSING OR BROKEN:
export default userRoutes;