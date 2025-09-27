import './style.css';

/* ===== Datos ===== */
const recipes = [
  // VEGANAS
  {
    id: 'curry-garbanzos-espinaca',
    title: 'Curry de garbanzos y espinaca',
    type: 'vegana',
    ingredients: ['garbanzos', 'espinaca', 'leche de coco', 'pasta de curry', 'arroz basmati'],
    description: 'Garbanzos cocidos, leche de coco, pasta de curry, espinaca fresca y arroz basmati.',
    cover: '/public/imgs/curry-garbanzos.jpg'
  },
  {
    id: 'tacos-lentejas-vegetales',
    title: 'Tacos de lentejas y vegetales',
    type: 'vegana',
    ingredients: ['tortillas de maíz', 'lentejas', 'palta', 'pico de gallo', 'cilantro'],
    description: 'Tortillas de maíz, lentejas condimentadas, palta, pico de gallo y cilantro.',
    cover: '/public/imgs/tacos-lentejas.jpg',
  },
  {
    id: 'hamburguesas-porotos-negros',
    title: 'Hamburguesas de porotos negros',
    type: 'vegana',
    ingredients: ['porotos negros', 'avena', 'cebolla', 'ajo', 'especias', 'pan integral'],
    description: 'Porotos negros, avena, cebolla, ajo y especias. A la plancha con pan integral.',
    cover: null,
  },
  {
    id: 'ensalada-quinoa-vegetales-asados',
    title: 'Ensalada de quinoa y vegetales asados',
    type: 'vegana',
    ingredients: ['quinoa', 'calabaza', 'zucchini', 'morrón', 'aceite de oliva', 'limón'],
    description: 'Quinoa con calabaza, zucchini y morrón al horno. Toque de oliva y limón.',
    cover: null,
  },
  {
    id: 'sopa-cremosa-calabaza-jengibre',
    title: 'Sopa cremosa de calabaza y jengibre',
    type: 'vegana',
    ingredients: ['calabaza', 'cebolla', 'jengibre', 'caldo de verduras', 'leche de coco'],
    description: 'Suave y perfumada con jengibre fresco y leche de coco.',
    cover: null,
  },

  // VEGETARIANAS
  {
    id: 'frittata-verduras-horno',
    title: 'Frittata de verduras al horno',
    type: 'vegetariana',
    ingredients: ['huevos', 'espinaca', 'champiñones', 'queso rallado', 'hierbas'],
    description: 'Huevos con espinaca y champiñones, gratinada con queso y hierbas.',
    cover: null,
  },
  {
    id: 'lasagna-vegetales-ricotta',
    title: 'Lasaña de vegetales y ricotta',
    type: 'vegetariana',
    ingredients: ['berenjena', 'zucchini', 'salsa de tomate', 'ricotta', 'mozzarella'],
    description: 'Capas de verduras asadas con salsa de tomate, ricotta y mozzarella.',
    cover: null,
  },
  {
    id: 'pizza-rucula-queso-cabra',
    title: 'Pizza casera de rúcula y queso de cabra',
    type: 'vegetariana',
    ingredients: ['masa de pizza', 'salsa de tomate', 'mozzarella', 'queso de cabra', 'rúcula'],
    description: 'Base casera con tomate, mozzarella, cabra y rúcula fresca.',
    cover: '/public/imgs/pizza-rucula.jpg',
  },
  {
    id: 'ensalada-caprese-pesto',
    title: 'Ensalada caprese con pesto',
    type: 'vegetariana',
    ingredients: ['tomate', 'mozzarella', 'albahaca', 'aceite de oliva', 'pesto'],
    description: 'Clásica caprese con un plus de pesto casero.',
    cover: null,
  },
  {
    id: 'gnocchi-papa-salsa-hongos',
    title: 'Ñoquis de papa con salsa de hongos',
    type: 'vegetariana',
    ingredients: ['ñoquis de papa', 'crema de leche', 'champiñones', 'perejil'],
    description: 'Ñoquis caseros con salsa cremosa de hongos y perejil.',
    cover: null,
  },
];

/* Un destacado no-receta (restaurante o marca) */
const featuredPlace = {
  kind: 'place',
  name: 'Verde Vivo • Restaurante',
  url: '#', // tu link real si lo tenés
  note: 'Estación saludable de temporada — bowls, wraps y pastelería veggie.',
};

/* ===== Helpers ===== */
const $ = (sel) => document.querySelector(sel);
const featuredGrid = $('#featuredGrid');
const listEl = $('#recipesList');
const countEl = $('#recipesCount');
const searchInput = $('#q');

/* normaliza para buscar (tolerante a acentos y mayúsculas) */
const normalize = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, ''); // quita acentos

/* ===== Render ===== */
const badge = (type) =>
  type === 'vegana'
    ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-verde-100 text-verde-700">Vegana</span>`
    : `<span class="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-[color:var(--color-crema)] text-neutral-700 border border-[color:var(--color-verde-50)]">Vegetariana</span>`;

function recipeCardHorizontal(r) {
  return `
<li class="rounded-xl border border-[color:var(--color-verde-50)] bg-crema shadow-sm overflow-hidden">
  <article class="flex items-stretch gap-3 p-3">
    <!-- imagen/placeholder -->
    <div class="w-32 shrink-0 aspect-[4/3] rounded-lg bg-verde-50 grid place-items-center text-verde-600 text-sm">
      ${r.type === 'vegana' ? '🌿' : '🧀'}
    </div>
    <div class="flex-1 min-w-0">
      <header class="flex items-start justify-between gap-2">
        <h3 class="font-bold text-lg leading-snug">${r.title}</h3>
        ${badge(r.type)}
      </header>
      <p class="text-sm text-neutral-700 mt-1">${r.description}</p>
      <p class="text-xs text-neutral-500 mt-1 truncate">
        Ingredientes: ${r.ingredients.join(', ')}
      </p>
    </div>
  </article>
</li>`;
}

function renderRecipes(items) {
  listEl.innerHTML = items.map(recipeCardHorizontal).join('');
  if (countEl) countEl.textContent = `${items.length} receta${items.length === 1 ? '' : 's'}`;
}

function featuredRecipeCard(r) {
  return `
<article class="rounded-xl border border-[color:var(--color-verde-50)] bg-crema shadow-sm overflow-hidden">
  <div class="aspect-[16/10] bg-cover bg-center bg-no-repeat"
       style="background-image:url('${r.cover ?? "/src/assets/recipes/default.webp"}')">
  </div>
  <div class="p-4">
    <div class="flex items-center justify-between mb-1">
      <h3 class="font-bold text-lg">${r.title}</h3>
      ${badge(r.type)}
    </div>
    <p class="text-sm text-neutral-700 line-clamp-2">${r.description}</p>
  </div>
</article>`;
}


function featuredPlaceCard(p) {
  return `
<article class="rounded-xl border border-[color:var(--color-verde-50)] bg-gradient-to-br from-verde-100 to-verde-200 shadow-sm overflow-hidden">
  <div class="p-4 h-full flex flex-col">
    <h3 class="font-extrabold text-lg text-verde-700 mb-1">${p.name}</h3>
    <p class="text-sm text-verde-700/90 flex-1">${p.note}</p>
    <a href="${p.url}" class="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-verde-700 hover:underline">Ver más →</a>
  </div>
</article>`;
}

function renderFeatured() {
  // Tomamos 2 recetas destacadas (podés elegir las que quieras por id)
  const picks = [
    recipes.find((r) => r.id === 'curry-garbanzos-espinaca') ?? recipes[0],
    recipes.find((r) => r.id === 'pizza-rucula-queso-cabra') ?? recipes[1],
  ];
  featuredGrid.innerHTML = [
    featuredRecipeCard(picks[0]),
    featuredRecipeCard(picks[1]),
    featuredPlaceCard(featuredPlace),
  ].join('');
}

/* ===== Búsqueda ===== */
function filterRecipes(q) {
  const n = normalize(q || '');
  if (!n) return recipes;
  return recipes.filter((r) => {
    const inTitle = normalize(r.title).includes(n);
    const inIngr = normalize(r.ingredients.join(' ')).includes(n);
    return inTitle || inIngr;
  });
}

/* Busca en tiempo real mientras escribís y también al enviar el form del hero */
const heroForm = document.querySelector('form[role="search"]');
heroForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  renderRecipes(filterRecipes(searchInput?.value || ''));
});
searchInput?.addEventListener('input', () => {
  renderRecipes(filterRecipes(searchInput.value));
});

/* ===== Navbar móvil (si lo usás) ===== */
document.getElementById('menuToggle')?.addEventListener('click', () => {
  const menu = document.getElementById('mobileMenu');
  menu?.classList.toggle('hidden');
});
document.getElementById('openSearch')?.addEventListener('click', () => {
  const q = document.getElementById('q');
  if (q) { q.scrollIntoView({ behavior: 'smooth', block: 'center' }); q.focus(); }
});

/* ===== Init ===== */
renderFeatured();
renderRecipes(recipes);

/* Año footer */
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
