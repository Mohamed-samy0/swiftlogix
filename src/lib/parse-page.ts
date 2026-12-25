export function parsePage(text: string | null) {
  const page = Number(text);

  if (!Number.isSafeInteger(page) || page < 1) return 1;

  return page;
}
