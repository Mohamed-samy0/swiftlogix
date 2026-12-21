export function getInitials(name: string): string {
  const words = name.split(" ").filter((word) => word !== "");
  const firstTwo = words.slice(0, 2);
  const initials = firstTwo.map((word) => word[0].toUpperCase());
  return initials.join("");
}
