import type { APIRoute, GetStaticPaths } from 'astro';
import { logoSvg, LOGO_COLORS, type LogoVariant } from '../../lib/logo';

// Static logo files: /logo/primary.svg, /logo/reversed.svg, /logo/iron.svg, /logo/terracotta.svg
export const getStaticPaths: GetStaticPaths = () =>
  (Object.keys(LOGO_COLORS) as LogoVariant[]).map((variant) => ({ params: { variant } }));

export const GET: APIRoute = ({ params }) =>
  new Response(logoSvg(params.variant as LogoVariant), { headers: { 'Content-Type': 'image/svg+xml' } });
