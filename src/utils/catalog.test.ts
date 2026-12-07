import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CATEGORIES,
  FEATURED_PRODUCT_SLOTS,
  PRODUCT_CATEGORIES,
  PRODUCT_SHEETS,
  REAL_PRODUCTS,
} from '../data/pharmacy';
import { getProductsByCategory, normalizeSearchText, searchCatalog } from './catalog';

test('catalog defines 29 stocked categories, 34 total categories, 145 distinct products and 10 featured slots', () => {
  assert.equal(FEATURED_PRODUCT_SLOTS.length, 10);
  assert.equal(PRODUCT_CATEGORIES.length, 29);
  assert.equal(CATEGORIES.length, 34);
  assert.equal(REAL_PRODUCTS.length, 145);
  assert.ok(FEATURED_PRODUCT_SLOTS.every((slot) => slot.product !== null));

  // Verify unique IDs across all 145 products and that every product belongs to a featured category
  const uniqueIds = new Set(REAL_PRODUCTS.map((p) => p.id));
  assert.equal(uniqueIds.size, 145);

  const featuredCategoryIds = new Set(PRODUCT_CATEGORIES.map((c) => c.id));
  assert.ok(REAL_PRODUCTS.every((p) => featuredCategoryIds.has(p.categoryId)));

  const directCountSum = PRODUCT_CATEGORIES.reduce(
    (sum, cat) => sum + REAL_PRODUCTS.filter((p) => p.categoryId === cat.id).length,
    0
  );
  assert.equal(directCountSum, 145);

  // Key clinical & department counts
  assert.equal(getProductsByCategory('antimalaricos').length, 2);
  assert.equal(getProductsByCategory('antibioticos').length, 11);
  assert.equal(getProductsByCategory('antiparasitarios').length, 4);
  assert.equal(getProductsByCategory('anti-hipertensivos').length, 12);
  assert.equal(getProductsByCategory('antidiabeticos').length, 3);
  assert.equal(getProductsByCategory('antitussicos').length, 10);
  assert.equal(getProductsByCategory('analgesicos-antipireticos').length, 9);
  assert.equal(getProductsByCategory('gastroenterologia-reidratacao').length, 5);
  assert.equal(getProductsByCategory('corticoides-antialergicos').length, 3);
  assert.equal(getProductsByCategory('sistema-nervoso-neurologia').length, 10);
  assert.equal(getProductsByCategory('urologia-andrologia').length, 3);
  assert.equal(getProductsByCategory('ginecologia-antifungicos').length, 5);
  assert.equal(getProductsByCategory('oftalmologia-nasal').length, 9);
  assert.equal(getProductsByCategory('antissepticos-curativos').length, 3);
  assert.equal(getProductsByCategory('pomadas-topica').length, 8);
  assert.equal(getProductsByCategory('produtos-dentarios').length, 3);
  assert.equal(getProductsByCategory('dermocosmetica-higiene').length, 15);
  assert.equal(getProductsByCategory('infantis-leites').length, 6);
  assert.equal(getProductsByCategory('vitaminas').length, 4);
  assert.equal(getProductsByCategory('suplementos').length, 2);
  assert.equal(getProductsByCategory('diagnostico-testes').length, 2);
  assert.equal(getProductsByCategory('material-penso-consumiveis').length, 4);
  assert.equal(getProductsByCategory('ortopedia-coluna-cervical').length, 2);
  assert.equal(getProductsByCategory('ortopedia-ombro-braco').length, 3);
  assert.equal(getProductsByCategory('ortopedia-punho').length, 3);
  assert.equal(getProductsByCategory('fisioterapia-reabilitacao').length, 1);
  assert.equal(getProductsByCategory('puericultura-transporte-infantil').length, 4);
  assert.equal(getProductsByCategory('saude-animal-veterinaria').length, 2);
  assert.equal(getProductsByCategory('outros-produtos').length, 1);

  // Parent departments aggregate child clinical categories cleanly
  assert.equal(getProductsByCategory('medicamentos').length, 81);
  assert.equal(getProductsByCategory('equipamentos-medicos').length, 15);
  assert.equal(getProductsByCategory('higiene-feminina').length, 5);
});

test('every real product has valid sheet metadata and non-empty crop coordinates within sheet bounds', () => {
  const validSheetPaths = new Set(Object.values(PRODUCT_SHEETS).map((s) => s.path));

  for (const product of REAL_PRODUCTS) {
    assert.ok(validSheetPaths.has(product.crop.sheetPath as never), `${product.id} invalid sheetPath`);
    assert.ok(product.crop.x >= 0 && product.crop.y >= 0, `${product.id} negative crop origin`);
    assert.ok(product.crop.w > 0 && product.crop.h > 0, `${product.id} non-positive crop size`);
    assert.ok(
      product.crop.x + product.crop.w <= product.crop.sheetWidth,
      `${product.id} exceeds sheet width`
    );
    assert.ok(
      product.crop.y + product.crop.h <= product.crop.sheetHeight,
      `${product.id} exceeds sheet height`
    );
    assert.ok(product.names.pt.length > 0 && product.indication.pt.length > 0);
    assert.ok(product.presentation.pt.length > 0 && product.composition.pt.length > 0);
  }
});

test('normalizeSearchText handles Portuguese accents and whitespace', () => {
  assert.equal(normalizeSearchText('  Antibióticos  '), 'antibioticos');
  assert.equal(normalizeSearchText('Imobilizador de Clavícula'), 'imobilizador de clavicula');
  assert.equal(normalizeSearchText('Óxido de Zinco'), 'oxido de zinco');
});

test('searchCatalog finds original and newly added pharmaceuticals, diagnostics, baby care and veterinary isolation accurately', () => {
  const albendazol = searchCatalog('albendazol', 'pt');
  assert.equal(albendazol.products.length, 2);
  assert.ok(albendazol.products.every((p) => p.categoryId === 'antiparasitarios'));

  const artemether = searchCatalog('artemether', 'pt');
  assert.equal(artemether.products.length, 2);
  assert.ok(artemether.products.every((p) => p.categoryId === 'antimalaricos'));

  const metformina = searchCatalog('metformina', 'pt');
  assert.equal(metformina.products.length, 2);
  assert.ok(metformina.products.every((p) => p.categoryId === 'antidiabeticos'));

  const omeprazol = searchCatalog('omeprazol', 'pt');
  assert.equal(omeprazol.products.length, 1);
  assert.equal(omeprazol.products[0].categoryId, 'gastroenterologia-reidratacao');

  const haldol = searchCatalog('haldol', 'pt');
  assert.equal(haldol.products.length, 2);
  assert.ok(haldol.products.every((p) => p.categoryId === 'sistema-nervoso-neurologia'));

  const lactogen = searchCatalog('lactogen', 'pt');
  assert.equal(lactogen.products.length, 1);
  assert.equal(lactogen.products[0].categoryId, 'infantis-leites');

  const binaxnow = searchCatalog('binaxnow', 'pt');
  assert.equal(binaxnow.products.length, 1);
  assert.equal(binaxnow.products[0].categoryId, 'diagnostico-testes');

  const bioOil = searchCatalog('bio-oil', 'pt');
  assert.equal(bioOil.products.length, 1);
  assert.equal(bioOil.products[0].categoryId, 'dermocosmetica-higiene');

  const veterinaria = searchCatalog('veterinaria', 'pt');
  assert.equal(veterinaria.products.length, 2);
  assert.ok(veterinaria.products.every((p) => p.categoryId === 'saude-animal-veterinaria'));

  const augmentin = searchCatalog('augmentin', 'pt');
  assert.equal(augmentin.products.length, 2);
  assert.ok(augmentin.products.every((p) => p.categoryId === 'antibioticos'));

  const rifampicina = searchCatalog('rifampicina', 'pt');
  assert.equal(rifampicina.products.length, 2);
  assert.ok(rifampicina.products.every((p) => p.categoryId === 'antibioticos'));

  const ambroxol = searchCatalog('ambroxol', 'pt');
  assert.equal(ambroxol.products.length, 3);
  assert.ok(ambroxol.products.every((p) => p.categoryId === 'antitussicos'));

  const lactulose = searchCatalog('lactulose', 'pt');
  assert.equal(lactulose.products.length, 1);
  assert.equal(lactulose.products[0].categoryId, 'gastroenterologia-reidratacao');

  const clomifeno = searchCatalog('clomifeno', 'pt');
  assert.equal(clomifeno.products.length, 1);
  assert.equal(clomifeno.products[0].categoryId, 'ginecologia-antifungicos');

  const avodart = searchCatalog('avodart', 'pt');
  assert.equal(avodart.products.length, 1);
  assert.equal(avodart.products[0].categoryId, 'urologia-andrologia');

  const uriage = searchCatalog('uriage', 'pt');
  assert.equal(uriage.products.length, 3);
  assert.ok(uriage.products.every((p) => p.categoryId === 'dermocosmetica-higiene'));

  const ferrograd = searchCatalog('ferrograd', 'pt');
  assert.equal(ferrograd.products.length, 1);
  assert.equal(ferrograd.products[0].categoryId, 'vitaminas');

  const wrist = searchCatalog('punho', 'pt');
  assert.equal(wrist.products.length, 4);
  assert.ok(wrist.categories.some((c) => c.id === 'ortopedia-punho'));

  const empty = searchCatalog('   ', 'pt');
  assert.equal(empty.categories.length, 0);
  assert.equal(empty.products.length, 0);
});
