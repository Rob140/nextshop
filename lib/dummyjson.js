import { cacheLife, cacheTag } from "next/cache";
import {
  DEPARTMENTS,
  formatSlugLabel,
  formatUSD,
  getDepartmentBySlug,
  getDepartmentForCategory,
} from "./format";

export {
  DEPARTMENTS,
  formatSlugLabel,
  formatUSD,
  getDepartmentBySlug,
  getDepartmentForCategory,
};

const BASE_URL = "https://dummyjson.com";

/**
 * Cached list of all DummyJSON categories (revalidated daily or on-demand via 'catalog' tag)
 */
export async function getCategories() {
  "use cache";
  cacheLife("days");
  cacheTag("catalog", "categories");

  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) {
    throw new Error(`Failed to load categories (${res.status})`);
  }
  return res.json();
}

/**
 * Cached home page hero & top-rated showcase products
 */
export async function getFeaturedHomeData() {
  "use cache";
  cacheLife("hours");
  cacheTag("catalog", "home-featured");

  const res = await fetch(
    `${BASE_URL}/products?limit=8&sortBy=rating&order=desc`
  );
  if (!res.ok) {
    throw new Error(`Failed to load featured products (${res.status})`);
  }
  const data = await res.json();
  return {
    products: data.products || [],
    cachedAt: new Date().toLocaleTimeString(),
  };
}

/**
 * Resolves optional catch-all [[...slug]] + URL searchParams (q, minRating, sort, page)
 */
export async function queryCatalog({
  slug = [],
  q = "",
  minRating = "",
  sort = "",
  page = 1,
  limit = 8,
}) {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  if (slug.length > 2) {
    return { isInvalidRoute: true };
  }

  let activeDepartment = null;
  let activeCategory = "";

  if (slug.length === 1) {
    activeDepartment = getDepartmentBySlug(slug[0]);
    if (!activeDepartment) {
      return { isInvalidRoute: true };
    }
  } else if (slug.length === 2) {
    activeDepartment = getDepartmentBySlug(slug[0]);
    if (!activeDepartment || !activeDepartment.categories.includes(slug[1])) {
      return { isInvalidRoute: true };
    }
    activeCategory = slug[1];
  }

  const currentPage = Math.max(1, Number(page) || 1);
  const skip = (currentPage - 1) * limit;
  const [sortBy = "", order = "asc"] = sort ? sort.split("-") : [];
  const ratingFloor = Number(minRating) || 0;
  const searchTerm = q.trim().toLowerCase();

  const canUseNativeEndpoint =
    !activeDepartment || Boolean(activeCategory);
  const needsClientSideFilter =
    Boolean(activeDepartment && !activeCategory) ||
    Boolean(searchTerm && activeCategory) ||
    ratingFloor > 0;

  let products = [];
  let total = 0;

  if (canUseNativeEndpoint && !needsClientSideFilter) {
    const params = new URLSearchParams({
      limit: String(limit),
      skip: String(skip),
    });
    if (sortBy) {
      params.set("sortBy", sortBy);
      params.set("order", order);
    }

    let endpoint = `${BASE_URL}/products`;
    if (searchTerm) {
      endpoint = `${BASE_URL}/products/search`;
      params.set("q", q.trim());
    } else if (activeCategory) {
      endpoint = `${BASE_URL}/products/category/${encodeURIComponent(activeCategory)}`;
    }

    const res = await fetch(`${endpoint}?${params.toString()}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch catalog (${res.status})`);
    }
    const data = await res.json();
    products = data.products || [];
    total = data.total || 0;
  } else {
    let pool = [];
    if (activeCategory) {
      const res = await fetch(
        `${BASE_URL}/products/category/${encodeURIComponent(activeCategory)}?limit=0`
      );
      if (!res.ok) throw new Error(`Category fetch failed (${res.status})`);
      const data = await res.json();
      pool = data.products || [];
    } else if (activeDepartment) {
      const responses = await Promise.all(
        activeDepartment.categories.map((cat) =>
          fetch(`${BASE_URL}/products/category/${encodeURIComponent(cat)}?limit=0`).then(
            (r) => {
              if (!r.ok) throw new Error(`Failed loading ${cat}`);
              return r.json();
            }
          )
        )
      );
      pool = responses.flatMap((d) => d.products || []);
    } else {
      const res = await fetch(`${BASE_URL}/products?limit=0`);
      if (!res.ok) throw new Error(`Catalog fetch failed (${res.status})`);
      const data = await res.json();
      pool = data.products || [];
    }

    let filtered = pool;
    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          item.title.toLowerCase().includes(searchTerm) ||
          (item.description &&
            item.description.toLowerCase().includes(searchTerm)) ||
          (item.brand && item.brand.toLowerCase().includes(searchTerm))
      );
    }

    if (ratingFloor > 0) {
      filtered = filtered.filter((item) => Number(item.rating || 0) >= ratingFloor);
    }

    if (sortBy) {
      filtered = [...filtered].sort((a, b) => {
        const dir = order === "desc" ? -1 : 1;
        if (sortBy === "title") {
          return a.title.localeCompare(b.title) * dir;
        }
        return ((Number(a[sortBy]) || 0) - (Number(b[sortBy]) || 0)) * dir;
      });
    }

    total = filtered.length;
    products = filtered.slice(skip, skip + limit);
  }

  return {
    isInvalidRoute: false,
    activeDepartment,
    activeCategory,
    products,
    total,
    currentPage,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    cachedAt: new Date().toLocaleTimeString(),
  };
}

/**
 * Cached single product detail + related items
 */
export async function getProductById(id) {
  "use cache";
  cacheLife("hours");
  cacheTag("catalog", `product-${id}`);

  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }

  const res = await fetch(`${BASE_URL}/products/${numericId}`);
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Failed to fetch product #${numericId} (${res.status})`);
  }

  const product = await res.json();

  const relRes = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(product.category)}?limit=5`
  );
  const relData = relRes.ok ? await relRes.json() : { products: [] };
  const related = (relData.products || [])
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return {
    product,
    related,
    cachedAt: new Date().toLocaleTimeString(),
  };
}
