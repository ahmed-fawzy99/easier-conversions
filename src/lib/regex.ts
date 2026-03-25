export const UNIT_REGEX =
  /\b\d{1,3}(?:,\d{3})*(?:\.\d+)?\s?(?:[a-zA-Z]+|")(?:\/[a-zA-Z]+)?\b/g;

export const TEMPERATURE_REGEX = /\b\d+(?:\.\d+)?\s?°[CF]\b/g;

// Splits a matched token (e.g. "100 km" or "37°C") into its numeric value and
// unit string. Handles optional thousands separators and no-space temperature
// formats like "37°C" in addition to the standard "100 km" form.
export const MATCH_PARSE_REGEX = /^([\d,]+(?:\.\d+)?)\s*(.+)$/;

// Matches domain patterns in the blockedSites preference, which can include
// wildcards (e.g. "*.google.com") and should be case-insensitive.
export const BLOCKED_SITE_REGEX = /^(?:\*\.|)(.+)$/i;
export const SITE_PATTERN_ESCAPE_REGEX = /[.+?^${}()|[\]\\]/g;
export const SITE_PATTERN_WILDCARD_REGEX = /\*/g;

export function combineRegexes(...patterns: RegExp[]): RegExp {
  return new RegExp(patterns.map((r) => r.source).join('|'), 'g');
}
