const splits = [
  { name: 'Transport', icon: 'fa-plane', pct: 30 },
  { name: 'Accommodation', icon: 'fa-bed', pct: 30 },
  { name: 'Food', icon: 'fa-utensils', pct: 20 },
  { name: 'Activities & Sightseeing', icon: 'fa-camera', pct: 10 },
  { name: 'Shopping & Others', icon: 'fa-bag-shopping', pct: 10 }
];

const budgetBox = document.getElementById('budgetList');

function money(amount) {
  return amount.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function buildRows(limit) {
  let rows = '';
  for (let i = 0; i < splits.length; i++) {
    const part = splits[i];
    const share = (limit * part.pct) / 100;
    rows += `
      <div class="b-row">
        <span><i class="fa-solid ${part.icon}"></i> ${part.name}</span>
        <span>${part.pct}% · $${money(share)}</span>
        <div class="bar"><div style="width:${part.pct * 3}%"></div></div>
      </div>`;
  }
  return rows;
}

function showBudgets() {
  const trips = getTrips();

  if (trips.length === 0) {
    budgetBox.innerHTML = '<p class="empty-msg">No trips yet. Add one on the Trips page.</p>';
    return;
  }

  let html = '';
  trips.forEach(function (trip) {
    html += `
      <div class="b-item">
        <div class="b-head">
          <div>
            <h3>${trip.name}</h3>
            <p><i class="fa-solid fa-location-dot"></i> ${trip.destination}</p>
          </div>
          <button class="b-view" data-id="${trip.id}">View budget</button>
        </div>

        <div class="b-breakdown" id="b-${trip.id}">
          <p class="b-total">Total budget: $${money(trip.limit)}</p>
          ${buildRows(trip.limit)}
        </div>
      </div>`;
  });
  budgetBox.innerHTML = html;
}

budgetBox.addEventListener('click', function (event) {
  const viewButton = event.target.closest('.b-view');
  if (!viewButton) {
    return;
  }

  const panel = document.getElementById('b-' + viewButton.dataset.id);
  const isOpen = panel.classList.toggle('open');

  if (isOpen) {
    viewButton.textContent = 'Hide budget';
  } else {
    viewButton.textContent = 'View budget';
  }
});

showBudgets();
