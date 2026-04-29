import { db } from "../db";
import { comments, users, posts } from "../db/schema";
import { eq } from "drizzle-orm";

export const commentService = {
  async createComment(data: { text: string; authorId: number; postId: number }) {
    const result = await db.insert(comments).values(data).returning();
    return result[0];
  },

  async getAllComments() {
    return await db
      .select({
        commentId: comments.id,
        text: comments.text,
        author: users.name,    // Join User
        postTitle: posts.title // Join Post
      })
      .from(comments)
      .leftJoin(users, eq(comments.authorId, users.id))
      .leftJoin(posts, eq(comments.postId, posts.id));
  }
};