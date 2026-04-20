import type { SyncUserPayload } from "@/contracts/auth/user-sync";
import { db, usersTable } from "@/server/db";

export async function syncUserWithDatabase(input: SyncUserPayload) {
  await db
    .insert(usersTable)
    .values({
      clerkId: input.clerkId,
      email: input.email,
      username: input.username,
      firstName: input.firstName,
      lastName: input.lastName,
      fullName: input.fullName,
      imageUrl: input.imageUrl,
      phoneNumber: input.phoneNumber,
      emailVerified: input.emailVerified,
      phoneVerified: input.phoneVerified,
      lastSignInAt: input.lastSignInAt ? new Date(input.lastSignInAt) : null,
    })
    .onConflictDoUpdate({
      target: usersTable.clerkId,
      set: {
        email: input.email,
        username: input.username,
        firstName: input.firstName,
        lastName: input.lastName,
        fullName: input.fullName,
        imageUrl: input.imageUrl,
        phoneNumber: input.phoneNumber,
        emailVerified: input.emailVerified,
        phoneVerified: input.phoneVerified,
        lastSignInAt: input.lastSignInAt ? new Date(input.lastSignInAt) : null,
        updatedAt: new Date(),
      },
    });
}
