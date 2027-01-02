

export function showToast(err: unknown)
{
  const message = err instanceof Error ? err.message : (err as any)?.message ?? String(err);
  console.error(`[toast] ${message}`);
}