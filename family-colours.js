// ─────────────────────────────────────────────────────────────────────────────
//  TEMPORARY DEMO — family colour scheme (fc-treemap issue #13)
//
//  Open the map with ?scheme=family to colour trees by plant family instead
//  of by genus. Without that parameter nothing here has any effect.
//  Copied from fc-treemap for review; not part of park-treemap.
//  To remove: delete this file, its <script> tag in index.html, and the
//  `window.familyColourMap ||` in loadData.
// ─────────────────────────────────────────────────────────────────────────────
(function () {
  if (new URLSearchParams(window.location.search).get('scheme') !== 'family') return;

  const hsl = (h, s, l) => `hsl(${h},${s}%,${l}%)`;

  const GENUS_FAMILY = {
    Abies: 'Pinaceae', Acer: 'Sapindaceae', Aesculus: 'Sapindaceae', Aigeiros: 'Salicaceae',
    Ailanthus: 'Simaroubaceae', Alnus: 'Betulaceae', Amelanchier: 'Rosaceae', Aria: 'Rosaceae',
    Betula: 'Betulaceae', Buddleja: 'Scrophulariaceae', Callitropsis: 'Cupressaceae', Carpinus: 'Betulaceae',
    Castanea: 'Fagaceae', Catalpa: 'Bignoniaceae', Ceanothus: 'Rhamnaceae', Cedrus: 'Pinaceae',
    Chaenomeles: 'Rosaceae', Chamaecyparis: 'Cupressaceae', Cordyline: 'Asparagaceae', Cornus: 'Cornaceae',
    Corylus: 'Betulaceae', Cotinus: 'Anacardiaceae', Cotoneaster: 'Rosaceae', Crataegus: 'Rosaceae',
    Cryptomeria: 'Cupressaceae', Cupressus: 'Cupressaceae', Fagus: 'Fagaceae', Forsythia: 'Oleaceae',
    Fraxinus: 'Oleaceae', Ginkgo: 'Ginkgoaceae', Hedlundia: 'Rosaceae', Hesperocyparis: 'Cupressaceae',
    Hesperotropsis: 'Cupressaceae', Ilex: 'Aquifoliaceae', Juglans: 'Juglandaceae', Juniperus: 'Cupressaceae',
    Laburnum: 'Fabaceae', Larix: 'Pinaceae', Ligustrum: 'Oleaceae', Liquidambar: 'Altingiaceae',
    Lycium: 'Solanaceae', Magnolia: 'Magnoliaceae', Malus: 'Rosaceae', Mespilus: 'Rosaceae',
    Nothofagus: 'Nothofagaceae', Nyssa: 'Nyssaceae', Picea: 'Pinaceae', Pinus: 'Pinaceae',
    Platanus: 'Platanaceae', Populus: 'Salicaceae', Prunus: 'Rosaceae', Pyracantha: 'Rosaceae',
    Pyrus: 'Rosaceae', Quercus: 'Fagaceae', Rhamnus: 'Rhamnaceae', Robinia: 'Fabaceae', Rosa: 'Rosaceae',
    Salix: 'Salicaceae', Sambucus: 'Viburnaceae', Scandosorbus: 'Rosaceae', Sorbus: 'Rosaceae',
    Taxodium: 'Cupressaceae', Taxus: 'Taxaceae', Thuja: 'Cupressaceae', Tilia: 'Malvaceae',
    Tsuga: 'Pinaceae', Ulex: 'Fabaceae', Ulmus: 'Ulmaceae', Viburnum: 'Viburnaceae', Vitis: 'Vitaceae',
    Wisteria: 'Fabaceae', Zelkova: 'Ulmaceae',
  };

  // Genus of a scientific name; hybrid genera are written "x Genus species".
  function genusOf(name) {
    const w = (name || '').trim().split(/\s+/);
    return /^[x×]$/i.test(w[0]) ? (w[1] || '') : w[0];
  }
  function familyOf(name) { return GENUS_FAMILY[genusOf(name)] || 'Unknown family'; }

  // [label, matchFn, hue, saturation, lightnessMin, lightnessMax, genusOrder?];
  // the first group a species matches wins. Tints run dark → light
  // alphabetically, or by genusOrder when given.
  const FAMILY_GROUPS = [
    ['Cherries (Prunus)',        n => genusOf(n) === 'Prunus',                              345, 60, 55, 85],
    ['Crabapples (Malus)',       n => genusOf(n) === 'Malus',                               285, 45, 48, 72],
    ['Other rose family',        n => familyOf(n) === 'Rosaceae',                           322, 50, 38, 62],
    ['Sycamore',                 n => n === 'Acer pseudoplatanus',                            0, 70, 48, 48],
    ['Other maples',             n => genusOf(n) === 'Acer',                                 24, 80, 45, 68],
    ['Horse chestnut',           n => genusOf(n) === 'Aesculus',                             40, 75, 45, 55],
    ['Limes (Malvaceae)',        n => familyOf(n) === 'Malvaceae',                           85, 55, 55, 70],
    ['Planes (Platanaceae)',     n => familyOf(n) === 'Platanaceae',                         55, 75, 52, 52],
    ['Oak & beech (Fagaceae)',   n => familyOf(n) === 'Fagaceae',                            28, 45, 28, 42],
    ['Cedars & pines',           n => familyOf(n) === 'Pinaceae' || genusOf(n) === 'Thuja', 225, 60, 25, 50,
                                 ['Cedrus', 'Thuja', 'Pinus', 'Picea']],
    ['Cypress family',           n => familyOf(n) === 'Cupressaceae',                       150, 50, 26, 46],
    ['Yew (Taxaceae)',           n => familyOf(n) === 'Taxaceae',                           135, 40, 22, 22],
    ['Olive family (Oleaceae)',  n => familyOf(n) === 'Oleaceae',                           205, 60, 42, 65],
    ['Birch family & Zelkova',   n => familyOf(n) === 'Betulaceae' || genusOf(n) === 'Zelkova',
                                                                                           105, 45, 35, 61,
                                 ['Betula', 'Carpinus', 'Corylus', 'Zelkova']],
    ['Holly (Aquifoliaceae)',    n => familyOf(n) === 'Aquifoliaceae',                      185, 55, 32, 32],
    ['Elder & viburnum',         n => familyOf(n) === 'Viburnaceae',                        255, 45, 55, 68],
    ['Willow family',            n => familyOf(n) === 'Salicaceae',                          68, 35, 38, 50],
    ['Pea family (Fabaceae)',    n => familyOf(n) === 'Fabaceae',                            66, 90, 44, 56],
    ['Sweetgum (Liquidambar)',   n => genusOf(n) === 'Liquidambar',                         355, 85, 46, 46],
    ['Magnolias',                n => familyOf(n) === 'Magnoliaceae',                       182, 85, 48, 62],
    ['Ginkgo',                   n => genusOf(n) === 'Ginkgo',                             46.8, 91.7, 66.9, 66.9], // #f8d65d
  ];

  // Same signature as index.html's buildColourMap: trees → Map(name → colour).
  window.familyColourMap = function (trees) {
    const allNames = [...new Set(trees.map(t => (t['Scientific name'] || '').trim()).filter(Boolean))].sort();
    const colourMap = new Map();
    for (const [, test, hue, sat, lMin, lMax, order] of FAMILY_GROUPS) {
      const matching = allNames.filter(n => !colourMap.has(n) && test(n));
      if (order) {
        const rank = n => { const i = order.indexOf(genusOf(n)); return i === -1 ? order.length : i; };
        matching.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
      }
      matching.forEach((name, i) => {
        const l = matching.length === 1 ? (lMin + lMax) / 2
          : Math.round(lMin + (i / (matching.length - 1)) * (lMax - lMin));
        colourMap.set(name, hsl(hue, sat, l));
      });
    }
    // Small families share muted colours: one hue per family, low saturation.
    const rest = allNames.filter(n => !colourMap.has(n));
    const families = [...new Set(rest.map(familyOf))].sort();
    families.forEach((fam, fi) => {
      const hue = Math.round((fi / families.length) * 360);
      rest.filter(n => familyOf(n) === fam).forEach((name, si, arr) => {
        const l = arr.length === 1 ? 52 : Math.round(45 + (si / (arr.length - 1)) * 15);
        colourMap.set(name, hsl(hue, 18, l));
      });
    });
    // Sheet values are trimmed when loaded, but keep untrimmed keys working too.
    for (const t of trees) {
      const raw = t['Scientific name'];
      if (raw && !colourMap.has(raw) && colourMap.has(raw.trim())) colourMap.set(raw, colourMap.get(raw.trim()));
    }
    return colourMap;
  };
})();
