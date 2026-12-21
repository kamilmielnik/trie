/**
 * Comparator that allows sorting {@link Node} keys alphabetically
 * with the exception of "wordEnd" which should always come first.
 *
 * Limitations:
 * - Keys are compared with `String.prototype.localeCompare` using the runtime's default locale,
 *   so the order may differ between environments, and some distinct keys (e.g. control characters) compare as equal.
 * - It is meant for sorting unique keys: it returns -1 when both keys are "wordEnd".
 *
 * @param key1 - First key to compare.
 * @param key2 - Second key to compare.
 * @returns -1 if key1 should precede key2, 0 if they're the same, 1 if key2 should precede key1.
 */
export const nodeKeyComparator = (key1: string, key2: string): number => {
  if (key1 === 'wordEnd') {
    return -1;
  }

  if (key2 === 'wordEnd') {
    return 1;
  }

  return key1.localeCompare(key2);
};
