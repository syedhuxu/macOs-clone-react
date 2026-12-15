import { useEffect, useState } from "react";

const formatDateTime = (date) => {
  const parts = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(date);
  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  );

  return `${values.weekday} ${values.month} ${values.day} ${values.hour}:${values.minute}`;
};

const DateTime = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return <time dateTime={now.toISOString()}>{formatDateTime(now)}</time>;
};

export default DateTime;
