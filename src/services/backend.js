export async function backend(route, body) {
  const res = await fetch(`/api/index.php?r=${route}`, body && {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) throw new Error(data?.error || 'Serveur PHP inaccessible');
  return data;
}
