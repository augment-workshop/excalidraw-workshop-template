import { createHash } from "crypto";

/**
 * Validates a collaborator name
 * @param name - The name to validate
 * @returns true if valid, false otherwise
 */
export const isValidCollaboratorName = (name: string): boolean => {
  if (!name || typeof name !== "string") {
    return false;
  }

  // Check length: 2-20 characters
  if (name.length < 2 || name.length > 20) {
    return false;
  }

  // Check alphanumeric (letters, numbers, spaces allowed)
  const alphanumericRegex = /^[a-zA-Z0-9\s]+$/;
  return alphanumericRegex.test(name);
};

/**
 * Generates a Gravatar URL from an email address
 * @param email - The email address
 * @param size - The size of the avatar (default: 80)
 * @returns The Gravatar URL
 */
export const getAvatarUrl = (email: string, size: number = 80): string => {
  if (!email || typeof email !== "string") {
    return `https://www.gravatar.com/avatar/?d=mp&s=${size}`;
  }

  // Normalize email: trim and lowercase
  const normalizedEmail = email.trim().toLowerCase();

  // Create MD5 hash of the email
  const hash = createHash("md5").update(normalizedEmail).digest("hex");

  // Return Gravatar URL with mystery person as default
  return `https://www.gravatar.com/avatar/${hash}?d=mp&s=${size}`;
};

/**
 * Calculates time since last active and returns a human-readable string
 * @param lastActiveTimestamp - The timestamp of last activity (in milliseconds)
 * @returns A human-readable string like "just now", "5 min ago", etc.
 */
export const getTimeSinceActive = (lastActiveTimestamp: number): string => {
  const now = Date.now();
  const diffMs = now - lastActiveTimestamp;

  // Handle future timestamps or invalid values
  if (diffMs < 0 || !Number.isFinite(diffMs)) {
    return "just now";
  }

  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 30) {
    return "just now";
  } else if (diffSeconds < 60) {
    return "less than a minute ago";
  } else if (diffMinutes === 1) {
    return "1 min ago";
  } else if (diffMinutes < 60) {
    return `${diffMinutes} min ago`;
  } else if (diffHours === 1) {
    return "1 hour ago";
  } else if (diffHours < 24) {
    return `${diffHours} hours ago`;
  } else if (diffDays === 1) {
    return "1 day ago";
  } else if (diffDays < 7) {
    return `${diffDays} days ago`;
  } else {
    return "over a week ago";
  }
};

/**
 * Determines if a collaborator is online based on their last activity timestamp
 * @param lastActiveTimestamp - The timestamp of last activity (in milliseconds)
 * @param timeoutMs - The timeout in milliseconds to consider someone offline (default: 30000 = 30 seconds)
 * @returns true if online, false if offline
 */
export const isCollaboratorOnline = (
  lastActiveTimestamp: number,
  timeoutMs: number = 30000,
): boolean => {
  const now = Date.now();
  const diffMs = now - lastActiveTimestamp;

  // Handle invalid timestamps
  if (!Number.isFinite(lastActiveTimestamp) || !Number.isFinite(diffMs)) {
    return false;
  }

  return diffMs <= timeoutMs;
};

