import { db } from '../db'; 
import { posts as postsTable, comments as commentsTable } from '../db/schema'; 
import { eq } from 'drizzle-orm';

export const postService = {
  // Retrieve all records
  getAllPosts: async () => {
    return await db.select().from(postsTable);
  },

  // Retrieve single record by primary key
  getPostById: async (id: number) => {
    const result = await db.select().from(postsTable).where(eq(postsTable.id, id));
    return result[0];
  },

  // Insert new record
  createPost: async (data: any) => {
    const result = await db.insert(postsTable).values(data).returning();
    return result[0];
  },

  // Partial update of a record
  updatePost: async (id: number, data: any) => {
    const result = await db
      .update(postsTable)
      .set(data)
      .where(eq(postsTable.id, id))
      .returning();
    return result[0]; 
  },

  // Removal of a record
  deletePost: async (id: number) => {
    const result = await db
      .delete(postsTable)
      .where(eq(postsTable.id, id))
      .returning();
    return result[0]; 
  },

  // --- RELATIONSHIP LOGIC ---

  // Implementation of User -> Posts relationship
  getPostsByUserId: async (userId: number) => {
    return await db.select().from(postsTable).where(eq(postsTable.authorId, userId));
  },

  // Implementation of Post -> Comments relationship
  getCommentsByPostId: async (postId: number) => {
    return await db.select().from(commentsTable).where(eq(commentsTable.postId, postId));
  }
};