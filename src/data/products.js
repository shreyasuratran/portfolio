// "Products I find interesting" flip cards.
// TODO(Shreya): replace all five placeholders. Front: name + icon.
// Back: one sentence on why you like it, one interaction detail you noticed.

export const products = Array.from({ length: 5 }, (_, i) => ({
  id: `product-${i + 1}`,
  name: `TODO(Shreya): product ${i + 1}`,
  icon: null,
  why: 'TODO(Shreya): why I like it',
  detail: 'TODO(Shreya): one interaction detail I noticed',
}));
