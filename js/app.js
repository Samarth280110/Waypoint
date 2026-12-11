const menuButton = document.querySelector('.menu-btn');
const navbar = document.querySelector('.navbar');
const overlay = document.querySelector('.overlay');

function toggleMenu() {
  navbar.classList.toggle('open');
  overlay.classList.toggle('show');
}

if (menuButton && navbar && overlay) {
  menuButton.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', toggleMenu);
}

const places = [
  { img: 'kyoto.webp', place: 'Kyoto, Japan', title: 'Kamikochi Alpine Valley',
    desc: 'A stunning alpine valley in the Northern Japanese Alps, famous for crystal rivers, lush forests, and dramatic mountain views.',
    country: 'Japan', temp: '17°', weather: 'Light Rain',
    date: '21 May, 3:30 PM', route: 'Dhaka → Japan', fame: [85, 92, 70] },
  { img: 'bali.jpg', place: 'Bali, Indonesia', title: 'Pura Ulun Danu Beratan',
    desc: 'A serene water temple on the shores of Lake Beratan, surrounded by mountains and mist.',
    country: 'Indonesia', temp: '27°', weather: 'Partly Cloudy',
    date: '2 Jun, 9:15 AM', route: 'Dhaka → Bali', fame: [78, 90, 65] },
  { img: 'paris.jpg', place: 'Paris, France', title: 'Eiffel Tower',
    desc: 'The iron icon of Paris, with sweeping city views, riverside walks and world-class cafés nearby.',
    country: 'France', temp: '9°', weather: 'Cloudy',
    date: '14 Jul, 11:00 PM', route: 'Dhaka → Paris', fame: [98, 94, 95] },
  { img: 'santorini.jpg', place: 'Santorini, Greece', title: 'Oia Village',
    desc: 'White-washed houses, blue domes and some of the most famous sunsets in the Mediterranean.',
    country: 'Greece', temp: '24°', weather: 'Sunny',
    date: '3 Aug, 6:45 AM', route: 'Dhaka → Santorini', fame: [88, 93, 72] }
];

let currentIndex = 0;

function showPlace() {
  const p = places[currentIndex];

  document.getElementById('heroImg').src = '../assets/images/' + p.img;
  document.getElementById('place').textContent = p.place;
  document.getElementById('title').textContent = p.title;
  document.getElementById('desc').textContent = p.desc;
  document.getElementById('country').textContent = p.country;
  document.getElementById('temp').textContent = p.temp;
  document.getElementById('weather').textContent = p.weather;
  document.getElementById('fdate').textContent = p.date;
  document.getElementById('route').textContent = p.route;
  document.getElementById('map').src =
    'https://maps.google.com/maps?q=' + encodeURIComponent(p.place) + '&z=9&output=embed';

  const donuts = document.querySelectorAll('.donut');
  donuts.forEach(function (donut, n) {
    donut.style.setProperty('--p', p.fame[n]);
    donut.querySelector('b').textContent = p.fame[n] + '%';
  });
}

function go(step) {
  const fadeItems = document.querySelectorAll('.swap');

  fadeItems.forEach(function (item) {
    item.classList.add('out');
  });

  setTimeout(function () {
    currentIndex = (currentIndex + step + places.length) % places.length;
    showPlace();
    fadeItems.forEach(function (item) {
      item.classList.remove('out');
    });
  }, 200);
}

const nextButton = document.getElementById('next');
const prevButton = document.getElementById('prev');

if (nextButton && prevButton) {
  nextButton.addEventListener('click', function () {
    go(1);
  });
  prevButton.addEventListener('click', function () {
    go(-1);
  });
}
