let last = 0;

/**
 * An id no other element has, for a label or a message to point at. They count
 * up in the order components are made, so a page rendered at build time and
 * the browser that takes it over give the same ones.
 */
export const newId = (name: string): string => `fui-${name}-${++last}`;
