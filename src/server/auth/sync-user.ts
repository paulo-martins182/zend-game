import { eq } from "drizzle-orm";
import { db, usersTable } from "@/src/server/db";

export type SyncUserInput = {
  clerkId: string;
  email: string;
  fullName: string;
};

export async function syncUserWithDatabase(input: SyncUserInput) {
  const existingUser = await db
    .select({ id: usersTable.id })
    .from(usersTable)
    .where(eq(usersTable.clerkId, input.clerkId))
    .limit(1);

  if (existingUser.length === 0) {
    await db.insert(usersTable).values({
      clerkId: input.clerkId,
      email: input.email,
      fullName: input.fullName,
    });
    return;
  }

  await db
    .update(usersTable)
    .set({
      email: input.email,
      fullName: input.fullName,
      updatedAt: new Date(),
    })
    .where(eq(usersTable.clerkId, input.clerkId));
}
