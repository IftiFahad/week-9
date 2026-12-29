export function formatDate(value) {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function isUpcomingEvent(event) {
  if (!event?.date) return event?.status === 'Upcoming';
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const eventDate = new Date(`${event.date}T00:00:00`);
  return eventDate >= today;
}

export function eventStatus(event) {
  return isUpcomingEvent(event) ? 'Upcoming' : 'Past';
}
