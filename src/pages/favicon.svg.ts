import type { APIRoute } from 'astro';
import { BASE_PATH, S_PATH } from '../lib/logo';

// Favicon: the primary mark on a limewash rounded tile (kit: always give the mark a limewash or iron backing).
export const GET: APIRoute = () =>
  new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -150 1264 1264"><rect x="-110" y="-150" width="1264" height="1264" rx="220" fill="#F4EDE1"/><path fill-rule="evenodd" fill="#1F1B17" d="${BASE_PATH}"/><path fill-rule="evenodd" fill="#A0441F" d="${S_PATH}"/></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
