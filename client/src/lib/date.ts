const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const AU_DATE_PATTERN = /^(\d{2})\/(\d{2})\/(\d{4})$/;

const isValidUtcDate = (date: Date, year: number, monthIndex: number, day: number) =>
  date.getUTCFullYear() === year &&
  date.getUTCMonth() === monthIndex &&
  date.getUTCDate() === day;

export const parsePublishDate = (value: string): Date | null => {
  if (!value) {
    return null;
  }

  if (ISO_DATE_PATTERN.test(value)) {
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return isValidUtcDate(date, year, month - 1, day) ? date : null;
  }

  const auMatch = value.match(AU_DATE_PATTERN);
  if (!auMatch) {
    return null;
  }

  const [, dayText, monthText, yearText] = auMatch;
  const day = Number(dayText);
  const month = Number(monthText);
  const year = Number(yearText);

  const date = new Date(Date.UTC(year, month - 1, day));
  return isValidUtcDate(date, year, month - 1, day) ? date : null;
};

export const toIsoDate = (value: string): string | null => {
  const date = parsePublishDate(value);
  return date ? date.toISOString().slice(0, 10) : null;
};

export const formatPublishDate = (value: string): string => {
  const date = parsePublishDate(value);
  if (!date) {
    return 'Unknown';
  }

  return new Intl.DateTimeFormat('en-AU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
};
