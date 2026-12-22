export const DEFAULT_SUPER_ADMIN_EMAIL = 'pelixyeon@gmail.com';

export function isDefaultSuperAdminEmail(email?: string | null): boolean {
  return (email || '').trim().toLowerCase() === DEFAULT_SUPER_ADMIN_EMAIL;
}
