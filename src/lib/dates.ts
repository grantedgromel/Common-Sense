const long = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });
export const formatDate = (d: Date) => long.format(d);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
