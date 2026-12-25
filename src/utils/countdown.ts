export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isFinished: boolean;
}

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = MS_PER_SECOND * 60;
const MS_PER_HOUR = MS_PER_MINUTE * 60;
const MS_PER_DAY = MS_PER_HOUR * 24;

/**
 * Calcula los días, horas, minutos y segundos restantes hasta una fecha ISO 8601.
 */
export function getTimeRemaining(
  targetIsoDate: string,
  nowMs: number = Date.now(),
): CountdownParts {
  const targetMs = Date.parse(targetIsoDate);

  if (Number.isNaN(targetMs)) {
    throw new Error(`Fecha objetivo inválida: ${targetIsoDate}`);
  }

  const diffMs = targetMs - nowMs;

  if (diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: true,
    };
  }

  const days = Math.floor(diffMs / MS_PER_DAY);
  const hours = Math.floor((diffMs % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((diffMs % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((diffMs % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    days,
    hours,
    minutes,
    seconds,
    isFinished: false,
  };
}

/**
 * Formatea un número de unidad con al menos 2 dígitos (ej. 4 -> "04").
 */
export function padUnit(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}
