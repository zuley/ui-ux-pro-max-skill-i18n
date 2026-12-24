import { createBrandIcon } from '@/lib/social-image';

export const dynamic = 'force-static';

export function GET() {
  return createBrandIcon(180);
}
