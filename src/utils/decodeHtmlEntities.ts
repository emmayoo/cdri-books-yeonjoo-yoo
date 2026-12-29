const CUT_ENTITY = /&[a-z]*$/
const CHARACTERS: Record<string, string> = {
  '&lt;': '<',
  '&gt;': '>',
  '&amp;': '&',
}

export function decodeHtmlEntities(text: string): string {
  return text
    .replace(CUT_ENTITY, '')
    .replace(/&(?:lt|gt|amp);/g, (entity) => CHARACTERS[entity] ?? '')
}
