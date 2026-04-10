import { NextRequest, NextResponse } from 'next/server';
import { getThemeForCountry, MAPLE_THEME } from '@/lib/countryTheme';

/**
 * GET /api/theme
 * Returns the primary colour theme for the visitor's country.
 * Vercel automatically sets x-vercel-ip-country on every request.
 * Falls back to Trust Blue for unknown countries.
 *
 * The admin/supplier side always receives Maple Red — enforced client-side
 * by checking the pathname before applying the theme.
 */
export async function GET(req: NextRequest) {
  const country = req.headers.get('x-vercel-ip-country') ?? '';
  const theme = getThemeForCountry(country);

  return NextResponse.json(
    { country: country || 'unknown', theme },
    {
      headers: {
        // Cache 1 hour — country rarely changes per session
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    }
  );
}
