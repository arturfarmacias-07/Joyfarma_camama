import { CATEGORIES, REAL_PRODUCTS, type Category, type Language, type Product } from '../data/pharmacy';

export interface SearchResult {
  query: string;
  categories: Category[];
  products: Product[];
}

export function normalizeSearchText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function searchCatalog(
  query: string,
  lang: Language,
  products: Product[] = REAL_PRODUCTS,
  categories: Category[] = CATEGORIES
): SearchResult {
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return {
      query: '',
      categories: [],
      products: [],
    };
  }

  const matchedCategories = categories.filter((category) => {
    const localName = normalizeSearchText(category.names[lang]);
    const ptName = normalizeSearchText(category.names.pt);
    const enName = normalizeSearchText(category.names.en);
    const frName = normalizeSearchText(category.names.fr);
    const localDesc = category.description
      ? normalizeSearchText(category.description[lang])
      : '';
    return (
      localName.includes(normalizedQuery) ||
      ptName.includes(normalizedQuery) ||
      enName.includes(normalizedQuery) ||
      frName.includes(normalizedQuery) ||
      localDesc.includes(normalizedQuery)
    );
  });

  const matchedProducts = products.filter((product) => {
    const names = [
      normalizeSearchText(product.names[lang]),
      normalizeSearchText(product.names.pt),
      normalizeSearchText(product.names.en),
      normalizeSearchText(product.names.fr),
    ];
    const brandName = normalizeSearchText(product.brand);
    const presentation = normalizeSearchText(product.presentation[lang]);
    const composition = normalizeSearchText(product.composition[lang]);
    const compositionPt = normalizeSearchText(product.composition.pt);
    const indication = normalizeSearchText(product.indication[lang]);
    const category = categories.find((c) => c.id === product.categoryId);
    const catName = category ? normalizeSearchText(category.names[lang]) : '';
    const parentCategory = category?.parentCategoryId
      ? categories.find((c) => c.id === category.parentCategoryId)
      : undefined;
    const parentCatName = parentCategory ? normalizeSearchText(parentCategory.names[lang]) : '';
    const keywordsHit = product.keywords.some((kw) =>
      normalizeSearchText(kw).includes(normalizedQuery)
    );

    return (
      names.some((n) => n.includes(normalizedQuery)) ||
      brandName.includes(normalizedQuery) ||
      presentation.includes(normalizedQuery) ||
      composition.includes(normalizedQuery) ||
      compositionPt.includes(normalizedQuery) ||
      indication.includes(normalizedQuery) ||
      catName.includes(normalizedQuery) ||
      parentCatName.includes(normalizedQuery) ||
      keywordsHit
    );
  });

  return {
    query: query.trim(),
    categories: matchedCategories,
    products: matchedProducts,
  };
}

export function getProductsByCategory(
  categoryId: string,
  products: Product[] = REAL_PRODUCTS,
  categories: Category[] = CATEGORIES
): Product[] {
  const childCategoryIds = new Set(
    categories.filter((cat) => cat.parentCategoryId === categoryId).map((cat) => cat.id)
  );
  return products.filter(
    (product) => product.categoryId === categoryId || childCategoryIds.has(product.categoryId)
  );
}
