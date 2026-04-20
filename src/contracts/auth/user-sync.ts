export const defaultUserSyncRoute = "/api/auth/sync-user";

export type SyncUserPayload = {
  clerkId: string;
  email: string | null;
  username: string | null;
  firstName: string | null;
  lastName: string | null;
  fullName: string;
  imageUrl: string | null;
  phoneNumber: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  lastSignInAt: string | null;
};

function isNullableString(value: unknown) {
  return value === null || typeof value === "string";
}

export function isSyncUserPayload(value: unknown): value is SyncUserPayload {
  if (!value || typeof value !== "object") {
    return false;
  }

  const payload = value as Record<string, unknown>;

  return (
    typeof payload.clerkId === "string" &&
    isNullableString(payload.email) &&
    isNullableString(payload.username) &&
    isNullableString(payload.firstName) &&
    isNullableString(payload.lastName) &&
    typeof payload.fullName === "string" &&
    isNullableString(payload.imageUrl) &&
    isNullableString(payload.phoneNumber) &&
    typeof payload.emailVerified === "boolean" &&
    typeof payload.phoneVerified === "boolean" &&
    isNullableString(payload.lastSignInAt)
  );
}
