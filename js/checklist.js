function formatDate(date, options) {
  return new Date(date + 'T00:00').toLocaleDateString('en-GB', options);
}

function saveChecklist(items) {
  updateTrip(getCurrentTrip().id, { checklist: items });
}

function showChecklist() {
  const trip = getCurrentTrip();
  const main = document.getElementById('clMain');

  if (!trip) {
    main.innerHTML = '<p class="empty-msg">Add a trip on the Trips page first.</p>';
    return;
  }

  let tripButtons = '';
  getTrips().forEach(function (item) {
    const activeClass = item.id === trip.id ? 'active' : '';
    tripButtons += `
      <button class="cl-trip ${activeClass}" data-id="${item.id}">
        <i class="fa-solid fa-location-dot"></i>
        <span><strong>${item.name}</strong><small>${item.destination}</small></span>
      </button>`;
  });
  document.getElementById('clTrips').innerHTML = tripButtons;

  const startText = formatDate(trip.start, { day: 'numeric', month: 'short' });
  const endText = formatDate(trip.end, { day: 'numeric', month: 'short', year: 'numeric' });

  document.getElementById('clHead').innerHTML = `
    <img src="../assets/images/bg.jpg" alt="">
    <div class="cl-info">
      <span class="chip"><i class="fa-solid fa-mountain"></i> My Trip</span>
      <h2>${trip.name}</h2>
      <p>
        <span><i class="fa-regular fa-calendar"></i>${startText} – ${endText}</span>
        <span><i class="fa-solid fa-location-dot"></i>${trip.destination}</span>
      </p>
    </div>`;

  let rows = '';
  if (trip.checklist.length === 0) {
    rows = '<p class="empty-msg">No places yet.</p>';
  } else {
    trip.checklist.forEach(function (point) {
      const doneClass = point.done ? 'done' : '';
      const checked = point.done ? 'checked' : '';
      rows += `
        <div class="cl-point ${doneClass}">
          <input type="checkbox" data-id="${point.id}" ${checked}>
          <div class="cl-thumb"><i class="fa-solid fa-location-dot"></i></div>
          <span>${point.text}</span>
          <button class="icon-action edit" data-id="${point.id}"><i class="fa-solid fa-pen"></i></button>
          <button class="icon-action delete" data-id="${point.id}"><i class="fa-solid fa-trash"></i></button>
        </div>`;
    });
  }

  main.innerHTML = `
    <h2 class="cl-title"><i class="fa-solid fa-location-dot"></i>Places to Visit</h2>
    <form class="cl-add">
      <input id="clInput" placeholder="Add a place to visit" required>
      <button type="submit">Add</button>
    </form>
    <div class="cl-list">${rows}</div>`;
}

document.addEventListener('click', function (event) {
  const button = event.target.closest('button');
  if (!button || !button.dataset.id) {
    return;
  }

  const id = button.dataset.id;
  const items = getCurrentTrip().checklist;

  if (button.classList.contains('cl-trip')) {
    setCurrentTrip(id);
  } else if (button.classList.contains('edit')) {
    const target = items.find(function (point) {
      return point.id === id;
    });
    const answer = prompt('Edit place', target.text) || '';
    const newText = answer.trim();
    if (!newText) {
      return;
    }
    const updated = items.map(function (point) {
      if (point.id === id) {
        return Object.assign({}, point, { text: newText });
      }
      return point;
    });
    saveChecklist(updated);
  } else {
    const remaining = items.filter(function (point) {
      return point.id !== id;
    });
    saveChecklist(remaining);
  }

  showChecklist();
});

document.addEventListener('change', function (event) {
  if (event.target.type !== 'checkbox') {
    return;
  }

  const items = getCurrentTrip().checklist;
  const updated = items.map(function (point) {
    if (point.id === event.target.dataset.id) {
      return Object.assign({}, point, { done: event.target.checked });
    }
    return point;
  });

  saveChecklist(updated);
  showChecklist();
});

document.addEventListener('submit', function (event) {
  event.preventDefault();

  const input = document.getElementById('clInput');
  const text = input.value.trim();

  if (text) {
    const items = getCurrentTrip().checklist;
    saveChecklist(items.concat([{ id: Date.now() + '', text: text, done: false }]));
  }

  showChecklist();
  document.getElementById('clInput').focus();
});

showChecklist();
