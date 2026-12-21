import { CLOSE_PARENS, OPEN_PARENS } from '../constants.ts';
import type { Node } from '../types.ts';

const CLOSE_PARENS_CODE = CLOSE_PARENS.charCodeAt(0);
const OPEN_PARENS_CODE = OPEN_PARENS.charCodeAt(0);

/**
 * Creates a new {@link Node} by deserializing given string.
 *
 * The inverse of {@link serialize}.
 *
 * Limitations:
 * - It does not fully validate its input. Given a string that was not returned by {@link serialize},
 *   it may silently drop words or create {@link Node | Nodes} without words instead of throwing.
 *
 * @param serialized - String with value returned by {@link serialize}.
 * @returns Instance of a root {@link Node} of deserialized string.
 */
export function deserialize(serialized: string): Node {
  const root: Node = {};

  if (serialized.length === 0) {
    return root;
  }

  if (serialized.charCodeAt(0) !== OPEN_PARENS_CODE) {
    throw new Error(`Syntax error: missing "${OPEN_PARENS}" at the start`);
  }

  const stack: Node[] = [];
  let node = root;

  for (let i = 1; i < serialized.length; ++i) {
    const code = serialized.charCodeAt(i);

    if (code === CLOSE_PARENS_CODE) {
      const parent = stack.pop();

      if (parent) {
        node = parent;
      } else if (i === serialized.length - 1) {
        return root;
      } else {
        throw new Error(`Syntax error: misplaced "${CLOSE_PARENS}"`);
      }
    } else if (code === OPEN_PARENS_CODE) {
      throw new Error(`Syntax error: misplaced "${OPEN_PARENS}"`);
    } else if (serialized.charCodeAt(i + 1) === OPEN_PARENS_CODE) {
      stack.push(node);
      node = getOrCreateChild(node, serialized[i]);
      ++i;
    } else {
      node[serialized[i]] = { wordEnd: true };
    }
  }

  throw new Error(`Syntax error: missing "${CLOSE_PARENS}" at the end`);
}

function getOrCreateChild(node: Node, character: string): Node {
  // `character` is one letter, so it is never "wordEnd" (the only key that can be `true`).
  const child = (node[character] as Node | undefined) ?? {};
  node[character] = child;
  return child;
}
