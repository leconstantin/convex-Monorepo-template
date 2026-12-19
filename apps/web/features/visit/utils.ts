function readData(error: unknown): { code?: string; message?: string } | null {
  if (typeof error !== "object" || error === null || !("data" in error)) {
    return null;
  }
  const { data } = error as { data: unknown };
  if (typeof data === "string") {
    return { code: data };
  }
  if (typeof data === "object" && data !== null && "code" in data) {
    const record = data as { code?: unknown; message?: unknown };
    return {
      code: typeof record.code === "string" ? record.code : undefined,
      message: typeof record.message === "string" ? record.message : undefined,
    };
  }
  return null;
}
const whitespace = /\s+/u;
export function firstName(fullName: string) {
  return fullName.trim().split(whitespace)[0] || fullName;
}
export function publicFormError(error: unknown) {
  const data = readData(error);
  if (data?.code === "RATE_LIMITED") {
    return "Please try again in a few minutes.";
  }
  if (data?.code === "VALIDATION" && data.message) {
    return data.message;
  }
  return "Something went wrong. Please try again.";
}
