import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC", // date-only strings are UTC; avoids showing the day before
  });
}

export function formatDateTime(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function getStatusColor(status) {
  switch (status.toLowerCase()) {
    case "certified":
    case "pass":
    case "safe":
      return "herb";
    case "pending":
    case "warning":
      return "amber";
    case "recalled":
    case "fail":
    case "unsafe":
      return "red";
    default:
      return "herb";
  }
}

export function getStatusBadgeClass(status) {
  switch (status.toLowerCase()) {
    case "certified":
    case "pass":
    case "safe":
      return "badge-success";
    case "pending":
    case "warning":
      return "badge-warning";
    case "recalled":
    case "fail":
    case "unsafe":
      return "badge-error";
    default:
      return "badge-warning";
  }
}

// Accepts a bare code or a RootStory link, in any letter case. Returns null if neither.
export function extractCode(text) {
  const lastPart = text.trim().split(/[?#]/)[0].replace(/\/+$/, "").split("/").pop();
  const code = lastPart.toUpperCase();
  return /^[A-Z]\d{3}[A-Z]{2}$/.test(code) ? code : null;
}

export async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for older browsers
  const textArea = document.createElement("textarea");
  textArea.value = text;
  document.body.appendChild(textArea);
  textArea.select();
  document.execCommand("copy");
  document.body.removeChild(textArea);
}
