const userSyncEndpoint = process.env.EXPO_PUBLIC_USER_SYNC_URL;
const syncedUserIds = new Set<string>();
let hasWarnedMissingEndpoint = false;

type SyncableUser = {
  id: string;
  fullName: string | null;
  firstName: string | null;
  primaryEmailAddress?: {
    emailAddress?: string | null;
  } | null;
};

type UserSyncPayload = {
  clerkId: string;
  email: string;
  fullName: string;
};

function getUserSyncPayload(user: SyncableUser): UserSyncPayload | null {
  const email = user.primaryEmailAddress?.emailAddress;

  if (!email) {
    console.error("[syncUserWithDb] User does not have a primary email address.");
    return null;
  }

  return {
    clerkId: user.id,
    email,
    fullName: user.fullName || user.firstName || "Anonymous",
  };
}

export async function syncUserWithDb(user: SyncableUser | null | undefined) {
  if (!user) return;

  const payload = getUserSyncPayload(user);
  if (!payload) return;

  if (!userSyncEndpoint) {
    if (__DEV__ && !hasWarnedMissingEndpoint) {
      console.info(
        "[syncUserWithDb] EXPO_PUBLIC_USER_SYNC_URL is not configured. " +
          "Skipping remote sync. Use a backend endpoint or a Clerk webhook to persist users.",
      );
      hasWarnedMissingEndpoint = true;
    }
    return;
  }

  if (syncedUserIds.has(payload.clerkId)) {
    return;
  }

  const response = await fetch(userSyncEndpoint, {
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
