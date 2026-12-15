const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;

const shortDateFormat = new Intl.DateTimeFormat(undefined, {
  day: "numeric",
  month: "short",
});

const shortDateWithYearFormat = new Intl.DateTimeFormat(undefined, {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const fullDateFormat = new Intl.DateTimeFormat(undefined, {
  dateStyle: "full",
  timeStyle: "short",
});

export const getRelativeTimeString = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();

  const differenceInSeconds = Math.floor(
    (now.getTime() - date.getTime()) / 1000,
  );

  if (differenceInSeconds < SECONDS_PER_MINUTE) {
    return "just now";
  }

  const differenceInMinutes = Math.floor(
    differenceInSeconds / SECONDS_PER_MINUTE,
  );

  if (differenceInMinutes < MINUTES_PER_HOUR) {
    return `${differenceInMinutes}m ago`;
  }

  const differenceInHours = Math.floor(differenceInMinutes / MINUTES_PER_HOUR);

  if (differenceInHours < HOURS_PER_DAY) {
    return `${differenceInHours}h ago`;
  }

  return date.getFullYear() === now.getFullYear()
    ? shortDateFormat.format(date)
    : shortDateWithYearFormat.format(date);
};

export const getFullDateString = (dateString: string): string =>
  fullDateFormat.format(new Date(dateString));
