import convert from './convert';
import { combineRegexes, MATCH_PARSE_REGEX, TEMPERATURE_REGEX, UNIT_REGEX } from './regex';
import type { Preferences } from '@/types/preferences';

const MATCH_REGEX = combineRegexes(UNIT_REGEX, TEMPERATURE_REGEX);

export const traverseTextNodes = (
  node: Node,
  callback: (textNode: Text) => void,
) => {
  if (node.nodeType === Node.TEXT_NODE) {
    callback(node as Text);
  } else {
    node.childNodes.forEach((child) => traverseTextNodes(child, callback));
  }
};

function tryConvertMatch(raw: string, userPreferences: Preferences): string | null {
  const parsed = raw.match(MATCH_PARSE_REGEX);
  if (!parsed) return null;
  const [, value, unit] = parsed;
  try {
    return convert({ value: Number(value.replace(/,/g, '')), from: unit, userPreferences });
  } catch {
    return null;
  }
}

function buildConversionSpan(original: string, converted: string): HTMLSpanElement {
  const span = document.createElement('span');
  span.dataset.ecOriginal = original;
  span.style.borderBottom = '1.5px solid oklch(0.4138 0.0846 259.8759 / 50%)';
  span.textContent = converted;
  return span;
}

function buildFragment(text: string, matches: RegExpMatchArray[], userPreferences: Preferences): DocumentFragment | null {
  const fragment = document.createDocumentFragment();
  let lastIndex = 0;
  let anyConverted = false;

  for (const match of matches) {
    const converted = tryConvertMatch(match[0], userPreferences);
    if (!converted) continue;

    if (match.index! > lastIndex) {
      fragment.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }

    fragment.appendChild(buildConversionSpan(match[0], converted));
    lastIndex = match.index! + match[0].length;
    anyConverted = true;
  }

  if (!anyConverted) return null;

  if (lastIndex < text.length) {
    fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
  }

  return fragment;
}

export const replacer = (textNode: Text, userPreferences: Preferences) => {
  if ((textNode.parentElement as HTMLElement)?.dataset?.ecOriginal) return;
  const text = textNode.textContent ?? '';
  const matches = [...text.matchAll(MATCH_REGEX)];
  if (matches.length === 0) return;

  const fragment = buildFragment(text, matches, userPreferences);
  if (fragment) textNode.parentNode?.replaceChild(fragment, textNode);
};
