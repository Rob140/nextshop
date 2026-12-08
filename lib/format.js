export const DEPARTMENTS = [
  {
    slug: "electronics",
    name: "Electronics & Tech",
    description: "Flagship smartphones, ultrabooks, tablets, and studio accessories.",
    categories: ["smartphones", "laptops", "tablets", "mobile-accessories"],
  },
  {
    slug: "fashion",
    name: "Apparel & Footwear",
    description: "Everyday essentials, sneakers, dresses, bags, and tailored shirts.",
    categories: [
      "mens-shirts",
      "mens-shoes",
      "womens-dresses",
      "womens-shoes",
      "womens-bags",
      "tops",
    ],
  },
  {
    slug: "home-beauty",
    name: "Home & Beauty",
    description: "Skincare, signature fragrances, modern furniture, and kitchen gear.",
    categories: [
      "beauty",
      "fragrances",
      "skin-care",
      "furniture",
      "home-decoration",
      "kitchen-accessories",
    ],
  },
  {
    slug: "lifestyle",
    name: "Watches & Lifestyle",
    description: "Chronographs, eyewear, fitness equipment, and pantry staples.",
    categories: [
      "mens-watches",
      "womens-watches",
      "sunglasses",
      "sports-accessories",
      "groceries",
    ],
  },
];

export function formatUSD(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(amount || 0));
}

export function formatSlugLabel(slug = "") {
  return String(slug)
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getDepartmentBySlug(deptSlug) {
  return DEPARTMENTS.find((d) => d.slug === deptSlug) || null;
}

export function getDepartmentForCategory(categorySlug) {
  return (
    DEPARTMENTS.find((d) => d.categories.includes(categorySlug)) || null
  );
}
