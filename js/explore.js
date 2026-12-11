const spots = [
  { name: 'Manali', wiki: 'Manali,_Himachal_Pradesh', country: 'India', cat: 'mountains', rating: 4.8, season: 'Oct–Jun', cost: 60,
    text: 'Snow peaks, cedar forests and riverside cafés in the Himalayas.' },
  { name: 'Interlaken', wiki: 'Interlaken', country: 'Switzerland', cat: 'mountains', rating: 4.9, season: 'Jun–Sep', cost: 220,
    text: 'Alpine lakes, cable cars and paragliding beneath the Jungfrau.' },
  { name: 'Banff', wiki: 'Banff_National_Park', country: 'Canada', cat: 'mountains', rating: 4.9, season: 'Jun–Sep', cost: 170,
    text: 'Turquoise lakes, wildlife and Rocky Mountain trails.' },

  { name: 'Bali', wiki: 'Tanah_Lot', country: 'Indonesia', cat: 'beaches', rating: 4.7, season: 'Apr–Oct', cost: 70,
    text: 'Rice terraces, water temples and surf beaches.' },
  { name: 'Santorini', wiki: 'Oia,_Greece', country: 'Greece', cat: 'beaches', rating: 4.8, season: 'May–Oct', cost: 190,
    text: 'White villages, blue domes and legendary sunsets.' },
  { name: 'Maldives', wiki: 'Baa_Atoll', country: 'Maldives', cat: 'beaches', rating: 4.9, season: 'Nov–Apr', cost: 300,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    text: 'Overwater villas, coral reefs and calm turquoise lagoons.' },
  { name: 'Amalfi Coast', wiki: 'Amalfi_Coast', country: 'Italy', cat: 'beaches', rating: 4.8, season: 'May–Sep', cost: 210,
    text: 'Cliffside villages, lemon groves and winding sea roads.' },

  { name: 'Paris', wiki: 'Paris', country: 'France', cat: 'cities', rating: 4.7, season: 'Apr–Jun', cost: 180,
    text: 'Cafés, museums and the Eiffel Tower lit up at night.' },
  { name: 'New York', wiki: 'New_York_City', country: 'USA', cat: 'cities', rating: 4.6, season: 'Apr–Jun', cost: 230,
    text: 'Skyscrapers, Broadway lights and Central Park strolls.' },
  { name: 'Istanbul', wiki: 'Istanbul', country: 'Türkiye', cat: 'cities', rating: 4.7, season: 'Apr–May', cost: 90,
    text: 'Where Europe meets Asia: bazaars, mosques and ferry rides.' },

  { name: 'Kyoto', wiki: 'Kyoto', country: 'Japan', cat: 'heritage', rating: 4.9, season: 'Mar–May', cost: 140,
    text: 'Temples, tea houses and lantern-lit lanes in cherry-blossom season.' },
  { name: 'Machu Picchu', wiki: 'Machu_Picchu', country: 'Peru', cat: 'heritage', rating: 4.9, season: 'May–Sep', cost: 110,
    text: 'An Inca citadel high in the clouds above the Sacred Valley.' },
  { name: 'Petra', wiki: 'Petra', country: 'Jordan', cat: 'heritage', rating: 4.8, season: 'Mar–May', cost: 100,
    text: 'A rose-red city carved into desert cliffs.' },

  { name: 'Golden Circle', wiki: 'Gullfoss', country: 'Iceland', cat: 'nature', rating: 4.8, season: 'Jun–Aug', cost: 200,
    text: 'Waterfalls, geysers and glaciers on the classic Icelandic loop.' },
  { name: 'Serengeti', wiki: 'Serengeti_National_Park', country: 'Tanzania', cat: 'nature', rating: 4.9, season: 'Jun–Oct', cost: 250,
    text: 'The great wildebeest migration across endless savanna.' },
  { name: 'Patagonia', wiki: 'Torres_del_Paine_National_Park', country: 'Chile & Argentina', cat: 'nature', rating: 4.9, season: 'Nov–Mar', cost: 130,
    text: 'Jagged peaks, glaciers and some of the world’s best hiking.' }
];

const icons = {
  mountains: 'fa-mountain',
  beaches: 'fa-umbrella-beach',
  cities: 'fa-city',
  heritage: 'fa-landmark',
  nature: 'fa-tree'
};

let activeCategory = 'all';
let searchText = '';
let photos = {};

try {
  photos = JSON.parse(localStorage.getItem('waypoint_photos2')) || {};
} catch (error) {
  photos = {};
}

function getSaved() {
  try {
    return JSON.parse(localStorage.getItem('waypoint_saved')) || [];
  } catch (error) {
    return [];
  }
}

function pictureFor(spot) {
  const source = spot.image || photos[spot.wiki];
  if (!source) {
    return '';
  }
  return `<img class="ex-img" src="${source}" alt="${spot.name}" loading="lazy" onerror="this.remove()">`;
}

function metaFor(spot) {
  return `
    <div class="ex-meta">
      <span><i class="fa-regular fa-sun"></i>${spot.season}</span>
      <span><i class="fa-solid fa-wallet"></i>~$${spot.cost}/day</span>
    </div>`;
}

function buildCard(spot, savedNames) {
  const isSaved = savedNames.includes(spot.name);
  const heartClass = isSaved ? 'on' : '';
  const heartStyle = isSaved ? 'solid' : 'regular';

  return `
    <article class="ex-card">
      <div class="ex-banner ${spot.cat}">
        <i class="fa-solid ${icons[spot.cat]}"></i>
        ${pictureFor(spot)}
        <span class="ex-rating"><i class="fa-solid fa-star"></i> ${spot.rating}</span>
        <button class="ex-heart ${heartClass}" data-name="${spot.name}" aria-label="Save ${spot.name}">
          <i class="fa-${heartStyle} fa-heart"></i>
        </button>
      </div>
      <div class="ex-body">
        <h3>${spot.name}</h3>
        <p class="ex-country"><i class="fa-solid fa-location-dot"></i>${spot.country}</p>
        <p>${spot.text}</p>
        ${metaFor(spot)}
      </div>
    </article>`;
}

function passesFilters(spot, savedNames) {
  if (activeCategory === 'saved') {
    if (!savedNames.includes(spot.name)) {
      return false;
    }
  } else if (activeCategory !== 'all' && spot.cat !== activeCategory) {
    return false;
  }

  const haystack = (spot.name + ' ' + spot.country).toLowerCase();
  return haystack.includes(searchText);
}

function showCards() {
  const savedNames = getSaved();
  const grid = document.getElementById('exGrid');

  const visible = spots.filter(function (spot) {
    return passesFilters(spot, savedNames);
  });

  if (visible.length === 0) {
    grid.innerHTML = '<p class="empty-msg">Nothing found. Try another search or category.</p>';
    return;
  }

  let html = '';
  visible.forEach(function (spot) {
    html += buildCard(spot, savedNames);
  });
  grid.innerHTML = html;
}

const featured = spots[Math.floor(Date.now() / 86400000) % spots.length];

function showFeature() {
  document.getElementById('exFeature').innerHTML = `
    <div class="ex-feature-art ${featured.cat}">
      <i class="fa-solid ${icons[featured.cat]}"></i>
      ${pictureFor(featured)}
    </div>
    <div class="ex-feature-info">
      <span class="chip"><i class="fa-solid fa-wand-magic-sparkles"></i> Destination of the day</span>
      <h2>${featured.name}, ${featured.country}</h2>
      <p>${featured.text}</p>
      ${metaFor(featured)}
    </div>`;
}

async function loadPhotos() {
  const missing = spots.filter(function (spot) {
    return !spot.image && !photos[spot.wiki];
  });

  if (missing.length === 0) {
    return;
  }

  await Promise.all(missing.map(async function (spot) {
    try {
      const response = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + spot.wiki);
      const data = await response.json();
      if (data.thumbnail) {
        photos[spot.wiki] = data.thumbnail.source;
      }
    } catch (error) {
      return;
    }
  }));

  localStorage.setItem('waypoint_photos2', JSON.stringify(photos));
  showFeature();
  showCards();
}

document.getElementById('exChips').addEventListener('click', function (event) {
  const chip = event.target.closest('.ex-chip');
  if (!chip) {
    return;
  }

  activeCategory = chip.dataset.cat;
  document.querySelectorAll('.ex-chip').forEach(function (other) {
    other.classList.toggle('active', other === chip);
  });
  showCards();
});

document.getElementById('exSearch').addEventListener('input', function (event) {
  searchText = event.target.value.trim().toLowerCase();
  showCards();
});

document.getElementById('exGrid').addEventListener('click', function (event) {
  const heart = event.target.closest('.ex-heart');
  if (!heart) {
    return;
  }

  const name = heart.dataset.name;
  const savedNames = getSaved();
  let updated;

  if (savedNames.includes(name)) {
    updated = savedNames.filter(function (item) {
      return item !== name;
    });
  } else {
    updated = savedNames.concat([name]);
  }

  localStorage.setItem('waypoint_saved', JSON.stringify(updated));
  showCards();
});

showFeature();
showCards();
loadPhotos();
