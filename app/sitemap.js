import { COMPANY } from '@/lib/site';
export default function sitemap() {
  return ['/', '/careers', '/student-projects', '/affiliate', '/privacy-policy', '/terms-of-service', '/cookie-policy'].map((p) => ({ url: COMPANY.url + p }));
}
