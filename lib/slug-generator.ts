/**
 * Generate a URL-friendly slug from text
 * @param text - The text to convert to a slug
 * @returns A URL-friendly slug
 * @example
 * generateSlug("Fresh Fish") // "fresh-fish"
 * generateSlug("Atlantic Salmon!!!") // "atlantic-salmon"
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase() // Convert to lowercase
    .trim() // Remove whitespace from edges
    .replace(/[^\w\s-]/g, "") // Remove special characters
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-"); // Replace multiple hyphens with single hyphen
}
