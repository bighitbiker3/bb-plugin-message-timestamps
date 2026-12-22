export type MessageMetadataLike = {
  role: string;
  initiator?: string;
};

export function isUserInitiatedMessage(message: MessageMetadataLike): boolean {
  return message.role === "user" && message.initiator === "user";
}

export function startOfLocalDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function startOfPreviousLocalDay(date: Date): number {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() - 1,
  ).getTime();
}

function validDate(timestamp: number): Date | null {
  if (!Number.isFinite(timestamp)) return null;
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatTime(date: Date, locale?: string): string {
  return date.toLocaleTimeString(locale, {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatSentAt(
  timestamp: number,
  now: Date = new Date(),
  locale?: string,
): string {
  const date = validDate(timestamp);
  if (!date) return "";

  const time = formatTime(date, locale);
  const day = startOfLocalDay(date);
  const today = startOfLocalDay(now);

  if (day === today) return time;
  if (day === startOfPreviousLocalDay(now)) return `Yesterday ${time}`;

  const datePart = date.toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    ...(date.getFullYear() === now.getFullYear() ? {} : { year: "numeric" }),
  });
  return `${datePart}, ${time}`;
}

export function formatSentAtTitle(timestamp: number, locale?: string): string {
  const date = validDate(timestamp);
  if (!date) return "";

  return `Sent ${date.toLocaleString(locale, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })}`;
}

export function formatSentAtIso(timestamp: number): string | undefined {
  const date = validDate(timestamp);
  return date ? date.toISOString() : undefined;
}
