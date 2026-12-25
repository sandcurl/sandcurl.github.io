export const mapSet = (set, transform) => new Set([...set].map(transform));

export const mapKeys = (object, transform) =>
  Object.fromEntries(Object.entries(object).map(([key, value]) => [transform(key), value]));
