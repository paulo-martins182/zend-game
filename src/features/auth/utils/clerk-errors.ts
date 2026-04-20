function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readMessage(value: unknown): string | null {
  if (!isRecord(value)) {
    return null;
  }

  const longMessage = value.longMessage;
  if (typeof longMessage === "string" && longMessage.length > 0) {
    return longMessage;
  }

  const message = value.message;
  if (typeof message === "string" && message.length > 0) {
    return message;
  }

  return null;
}

export function formatClerkError(error: unknown, fallback: string) {
  if (Array.isArray(error)) {
    const firstMessage = error.map(readMessage).find(Boolean);
    return firstMessage ?? fallback;
  }

  const directMessage = readMessage(error);
  if (directMessage) {
    return directMessage;
  }

  if (isRecord(error) && Array.isArray(error.errors)) {
    const nestedMessage = error.errors.map(readMessage).find(Boolean);
    return nestedMessage ?? fallback;
  }

  return fallback;
}
