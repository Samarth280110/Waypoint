const popup = document.getElementById('tripModal');
const tripForm = document.getElementById('tripForm');
const tripList = document.getElementById('tripList');
let editingId = null;

function openModal(trip) {
  const heading = document.getElementById('modalTitle');

  if (trip) {
    editingId = trip.id;
    heading.textContent = 'Edit Trip';
    tripForm.tripName.value = trip.name;
    tripForm.destination.value = trip.destination;
    tripForm.start.value = trip.start;
    tripForm.end.value = trip.end;
    tripForm.limit.value = trip.limit;
  } else {
    editingId = null;
    heading.textContent = 'New Trip';
  }

  popup.classList.add('show');
}

function closeModal() {
  popup.classList.remove('show');
  tripForm.reset();
  editingId = null;
}

function escapeHtml(text) {
  const holder = document.createElement('div');
  holder.textContent = text;
  return holder.innerHTML;
}

function formatDate(date) {
  return new Date(date + 'T00:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short'
  });
}

function renderTrips() {
  const trips = getTrips();

  if (trips.length === 0) {
    tripList.innerHTML = '<p class="empty-msg">No trips planned yet. Tap the + button to add one.</p>';
    return;
  }

  let html = '';
  trips.forEach(function (trip) {
    html += `
      <div class="trip-item">
        <div>
          <h3>${escapeHtml(trip.name)}</h3>
          <p><i class="fa-solid fa-location-dot"></i> ${escapeHtml(trip.destination)}</p>
          <small><i class="fa-regular fa-calendar"></i> ${formatDate(trip.start)} - ${formatDate(trip.end)}</small>
        </div>
        <div class="trip-side">
          <span class="trip-budget">$${trip.limit}</span>
          <button class="icon-action edit" data-id="${trip.id}"><i class="fa-solid fa-pen"></i></button>
          <button class="icon-action delete" data-id="${trip.id}"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    `;
  });
  tripList.innerHTML = html;
}

document.getElementById('addTrip').addEventListener('click', function () {
  openModal();
});

document.getElementById('closeModal').addEventListener('click', closeModal);

popup.addEventListener('click', function (event) {
  if (event.target === popup) {
    closeModal();
  }
});

tripForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = tripForm.tripName.value;
  const destination = tripForm.destination.value;
  const start = tripForm.start.value;
  const end = tripForm.end.value;
  const limit = Number(tripForm.limit.value);

  if (editingId) {
    updateTrip(editingId, {
      name: name,
      destination: destination,
      start: start,
      end: end,
      limit: limit
    });
  } else {
    addTrip(name, destination, start, end, limit);
  }

  closeModal();
  renderTrips();
});

tripList.addEventListener('click', function (event) {
  const clicked = event.target.closest('button');
  if (!clicked) {
    return;
  }

  const id = clicked.dataset.id;

  if (clicked.classList.contains('edit')) {
    openModal(getTrip(id));
    return;
  }

  if (confirm('Delete this trip?')) {
    deleteTrip(id);
    renderTrips();
  }
});

renderTrips();
