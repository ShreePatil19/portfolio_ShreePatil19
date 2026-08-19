// Copy rules shared by tests and scripts.
// The portfolio never uses em-dashes (U+2014) or en-dashes (U+2013).
export const BAD_DASH = /[—–]/;

export const hasBadDashes = (value) => BAD_DASH.test(value);

// Visit every string inside nested arrays/objects. fn(string, jsonPath).
export function walkStrings(value, fn, path = '$') {
  if (typeof value === 'string') {
    fn(value, path);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, i) => walkStrings(item, fn, `${path}[${i}]`));
    return;
  }
  if (value && typeof value === 'object') {
    Object.entries(value).forEach(([key, item]) => walkStrings(item, fn, `${path}.${key}`));
  }
}
