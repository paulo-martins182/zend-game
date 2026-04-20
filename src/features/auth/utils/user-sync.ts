import { defaultUserSyncRoute, type SyncUserPayload } from "@/contracts/auth/user-sync";

const syncedUserIds = new Set<string>();

type SyncableUser = {
  firstName: string | null;
  fullName: string | null;
  hasVerifiedEmailAddress: boolean;
  hasVerifiedPhoneNumber: boolean;
  id: string;
  imageUrl?: string | null;
  lastName: string | null;
  lastSignInAt?: Date | null;
  primaryEmailAddress?: {
    emailAddress?: string | null;
  } | null;
  primaryPhoneNumber?: {
    phoneNumber?: string | null;
  } | null;
  username?: string | null;
};

type SyncUserParams = {
  user: SyncableUser | null | undefined;
};

function getUserSyncPayload(user: SyncableUser): SyncUserPayload {
  const email = user.primaryEmailAddress?.emailAddress ?? null;
  const username = user.username ?? null;
  const firstName = user.firstName ?? null;
  const lastName = user.lastName ?? null;
  const phoneNumber = user.primaryPhoneNumber?.phoneNumber ?? null;
  const computedFullName =
    user.fullName ||
    [firstName, lastName].filter(Boolean).join(" ").trim() ||
    username ||
    email ||
    phoneNumber ||
    user.id;

  return {
    clerkId: user.id,
    email,
    username,
    firstName,
    lastName,
    fullName: computedFullName,
    imageUrl: user.imageUrl ?? null,
    phoneNumber,
    emailVerified: user.hasVerifiedEmailAddress,
    phoneVerified: user.hasVerifiedPhoneNumber,
    lastSignInAt: user.lastSignInAt ? user.lastSignInAt.toISOString() : null,
  };
}

export async function syncUserWithDb({ user }: SyncUserParams) {
  if (!user) return;

  const payload = getUserSyncPayload(user);

  if (syncedUserIds.has(payload.clerkId)) {
    return;
  }

  const response = await fetch(defaultUserSyncRoute, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const responseText = await response.text();
    throw new Error(
      `[syncUserWithDb] Remote sync failed with status ${response.status}: ${responseText}`,
    );
  }

  syncedUserIds.add(payload.clerkId);
}
