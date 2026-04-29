import { db } from "../db";
import { users } from "../db/schema";

export const userService = {
  async createUser(data: { name: string; email: string }) {
    const result = await db.insert(users).values(data).returning();
    return result[0];
  },
  
  async getAllUsers() {
    return await db.select().from(users);
  }
};