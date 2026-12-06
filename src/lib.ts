export const postUrl = (p: { id: string; data: { href?: string } }) => p.data.href ?? `/posts/${p.id}/`;
