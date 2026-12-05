// Opening hours of UltraVet JP, always evaluated in João Pessoa's time zone,
// whatever the visitor's own clock says.

const TIME_ZONE = "America/Fortaleza";

/** Opening hours by weekday (0 = Sunday), whole hours, close is exclusive. */
export const HOURS = {
  0: null,
  1: { open: 8, close: 17 },
  2: { open: 8, close: 17 },
  3: { open: 8, close: 17 },
  4: { open: 8, close: 17 },
  5: { open: 8, close: 17 },
  6: { open: 8, close: 13 },
};

const DAY_NAMES = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const WEEKDAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  weekday: "short",
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23",
});

/** Weekday and decimal hour in João Pessoa for the given instant. */
export function localTime(now) {
  const parts = Object.fromEntries(formatter.formatToParts(now).map((p) => [p.type, p.value]));
  return { day: WEEKDAYS[parts.weekday], hour: Number(parts.hour) + Number(parts.minute) / 60 };
}

/** @returns {{ open: boolean, text: string }} */
export function getOpenStatus(now) {
  const { day, hour } = localTime(now);
  const today = HOURS[day];

  if (today && hour >= today.open && hour < today.close) {
    return { open: true, text: `Aberto agora, até ${today.close}h` };
  }

  const startOffset = today && hour < today.open ? 0 : 1;
  for (let offset = startOffset; offset <= 7; offset++) {
    const nextDay = (day + offset) % 7;
    const hours = HOURS[nextDay];
    if (!hours) continue;
    const when = offset === 0 ? "hoje" : offset === 1 ? "amanhã" : DAY_NAMES[nextDay];
    return { open: false, text: `Fechado agora. Abre ${when} às ${hours.open}h` };
  }
  return { open: false, text: "Fechado agora" };
}
