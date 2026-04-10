/**
 * countryTheme.ts
 * Maps a visitor's country (from IP) to a primary colour + deep variant.
 * The supplier/admin side always stays Maple Red regardless.
 *
 * Usage:
 *   import { getThemeForCountry } from '@/lib/countryTheme';
 *   const theme = getThemeForCountry('AE');  // { primary, deep, tint, name }
 */

export interface CountryTheme {
  primary: string;       // Main accent colour (buttons, links, stats)
  deep:    string;       // Darker shade for hover states
  tint:    string;       // Very light tint for badges, card accents
  name:    string;       // Human-readable label (for debugging)
}

/** Canadian supplier side — always maple red */
export const MAPLE_THEME: CountryTheme = {
  primary: '#C8102E',
  deep:    '#A00C24',
  tint:    'rgba(200,16,46,0.08)',
  name:    'Maple Red',
};

/**
 * Country → theme map.
 * Logic: colour must feel natural and trustworthy in that market.
 * Red is avoided where it signals caution/danger (Middle East, Europe UI).
 */
const THEMES: Record<string, CountryTheme> = {
  // ── Canada (supplier side handled separately, but included for completeness)
  CA: MAPLE_THEME,

  // ── East Asia ────────────────────────────────────────────────────────────
  // China: red = luck & prosperity — keep maple-adjacent
  CN: { primary: '#D4382A', deep: '#AA2A1E', tint: 'rgba(212,56,42,0.08)', name: 'Prosperity Red' },
  // Japan: teal/forest — nature, quality, calm; red is fine but blue is more trusted in B2B
  JP: { primary: '#2B7A6F', deep: '#1F5C54', tint: 'rgba(43,122,111,0.08)', name: 'Pine Teal' },
  // South Korea: deep blue — technology, authority
  KR: { primary: '#1A4FA0', deep: '#133A7A', tint: 'rgba(26,79,160,0.08)', name: 'Seoul Blue' },
  // Taiwan
  TW: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Trust Blue' },

  // ── South & Southeast Asia ───────────────────────────────────────────────
  // India: saffron/orange — vitality, auspiciousness, dominant cultural accent
  IN: { primary: '#E07B20', deep: '#B5621A', tint: 'rgba(224,123,32,0.08)', name: 'Saffron Orange' },
  // Indonesia, Malaysia: deep teal — growth, stability, Islamic green undertones
  ID: { primary: '#0F7A6E', deep: '#0A5C52', tint: 'rgba(15,122,110,0.08)', name: 'Batik Teal' },
  MY: { primary: '#0F7A6E', deep: '#0A5C52', tint: 'rgba(15,122,110,0.08)', name: 'Batik Teal' },
  // Philippines, Vietnam, Thailand: warm blue
  PH: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Trust Blue' },
  VN: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Trust Blue' },
  TH: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Trust Blue' },
  // Pakistan, Bangladesh: deep green — Islamic tradition, national colour
  PK: { primary: '#1A6B3C', deep: '#125230', tint: 'rgba(26,107,60,0.08)', name: 'Crescent Green' },
  BD: { primary: '#1A6B3C', deep: '#125230', tint: 'rgba(26,107,60,0.08)', name: 'Crescent Green' },

  // ── Middle East & Gulf ───────────────────────────────────────────────────
  // Red = caution in Islamic contexts — deep blue = authority & trust
  AE: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Gulf Blue' },
  SA: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Gulf Blue' },
  QA: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Gulf Blue' },
  KW: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Gulf Blue' },
  OM: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Gulf Blue' },
  BH: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Gulf Blue' },
  IQ: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Gulf Blue' },
  JO: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Gulf Blue' },
  EG: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Gulf Blue' },
  IL: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Gulf Blue' },

  // ── Europe ────────────────────────────────────────────────────────────────
  // Red = warning/stop in European UI — corporate blue = professionalism
  DE: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  GB: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  FR: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  NL: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  BE: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  IT: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  ES: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  PL: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  SE: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  NO: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  DK: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  CH: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  AT: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  PT: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  IE: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  FI: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  GR: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  CZ: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  RO: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },
  HU: { primary: '#2E5FA3', deep: '#1F4680', tint: 'rgba(46,95,163,0.08)', name: 'Corporate Blue' },

  // ── Africa ────────────────────────────────────────────────────────────────
  // Royal purple = premium, ambition — stands out in pan-African markets
  NG: { primary: '#7B3FA0', deep: '#5E2E7A', tint: 'rgba(123,63,160,0.08)', name: 'Royal Purple' },
  ZA: { primary: '#7B3FA0', deep: '#5E2E7A', tint: 'rgba(123,63,160,0.08)', name: 'Royal Purple' },
  KE: { primary: '#7B3FA0', deep: '#5E2E7A', tint: 'rgba(123,63,160,0.08)', name: 'Royal Purple' },
  GH: { primary: '#7B3FA0', deep: '#5E2E7A', tint: 'rgba(123,63,160,0.08)', name: 'Royal Purple' },
  ET: { primary: '#7B3FA0', deep: '#5E2E7A', tint: 'rgba(123,63,160,0.08)', name: 'Royal Purple' },
  TZ: { primary: '#7B3FA0', deep: '#5E2E7A', tint: 'rgba(123,63,160,0.08)', name: 'Royal Purple' },
  SN: { primary: '#7B3FA0', deep: '#5E2E7A', tint: 'rgba(123,63,160,0.08)', name: 'Royal Purple' },
  CI: { primary: '#7B3FA0', deep: '#5E2E7A', tint: 'rgba(123,63,160,0.08)', name: 'Royal Purple' },
  CM: { primary: '#7B3FA0', deep: '#5E2E7A', tint: 'rgba(123,63,160,0.08)', name: 'Royal Purple' },
  MA: { primary: '#7B3FA0', deep: '#5E2E7A', tint: 'rgba(123,63,160,0.08)', name: 'Royal Purple' },

  // ── Americas (non-Canada) ─────────────────────────────────────────────────
  // USA: stays blue — familiar B2B palette
  US: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Trust Blue' },
  // Brazil / LatAm: green — growth, nature, echoes both flags
  BR: { primary: '#1A8040', deep: '#126030', tint: 'rgba(26,128,64,0.08)', name: 'Amazon Green' },
  MX: { primary: '#1A8040', deep: '#126030', tint: 'rgba(26,128,64,0.08)', name: 'Amazon Green' },
  AR: { primary: '#1A8040', deep: '#126030', tint: 'rgba(26,128,64,0.08)', name: 'Amazon Green' },
  CO: { primary: '#1A8040', deep: '#126030', tint: 'rgba(26,128,64,0.08)', name: 'Amazon Green' },
  CL: { primary: '#1A8040', deep: '#126030', tint: 'rgba(26,128,64,0.08)', name: 'Amazon Green' },
  PE: { primary: '#1A8040', deep: '#126030', tint: 'rgba(26,128,64,0.08)', name: 'Amazon Green' },

  // ── Oceania ───────────────────────────────────────────────────────────────
  AU: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Trust Blue' },
  NZ: { primary: '#1A6FBF', deep: '#125299', tint: 'rgba(26,111,191,0.08)', name: 'Trust Blue' },
};

/** Default for unknown countries */
const DEFAULT_THEME: CountryTheme = {
  primary: '#1A6FBF',
  deep:    '#125299',
  tint:    'rgba(26,111,191,0.08)',
  name:    'Trust Blue',
};

export function getThemeForCountry(countryCode: string): CountryTheme {
  if (!countryCode) return DEFAULT_THEME;
  return THEMES[countryCode.toUpperCase()] ?? DEFAULT_THEME;
}
