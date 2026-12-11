const TRIPS_KEY = 'waypoint_trips';
const CURRENT_KEY = 'waypoint_current';

function getTrips() {
  const saved = localStorage.getItem(TRIPS_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

function saveTrips(trips) {
  localStorage.setItem(TRIPS_KEY, JSON.stringify(trips));
}

function addTrip(name, destination, start, end, limit) {
  const trips = getTrips();
  const id = Date.now().toString();
  trips.push({
    id: id,
    name: name,
    destination: destination,
    start: start,
    end: end,
    limit: Number(limit),
    budget: [],
    checklist: []
  });
  saveTrips(trips);
  setCurrentTrip(id);
}

function getTrip(id) {
  return getTrips().find(function (trip) {
    return trip.id === id;
  });
}

function updateTrip(id, data) {
  const trips = getTrips().map(function (trip) {
    if (trip.id === id) {
      return Object.assign({}, trip, data);
    }
    return trip;
  });
  saveTrips(trips);
}

function deleteTrip(id) {
  const remaining = getTrips().filter(function (trip) {
    return trip.id !== id;
  });
  saveTrips(remaining);
}

function setCurrentTrip(id) {
  localStorage.setItem(CURRENT_KEY, id);
}

function getCurrentTrip() {
  const trip = getTrip(localStorage.getItem(CURRENT_KEY));
  if (trip) {
    return trip;
  }
  return getTrips()[0];
}
