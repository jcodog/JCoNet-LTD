export const publicHighlights = `SELECT product, message FROM product_highlights
  WHERE published AND product IN ('codstats', 'cleo') AND message <> ''`;
