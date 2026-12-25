export interface WeddingConfig {
  couple: {
    names: string;
    monogram: string;
  };
  event: {
    /** Fecha y hora del evento en formato ISO 8601 con zona horaria (ej. -03:00 para Argentina). */
    targetIsoDate: string;
    shortDate: string;
    spacedDate: string;
    locationSummary: string;
    calendarTitle: string;
    calendarDescription: string;
  };
  hero: {
    eyebrow: string;
    imageAlt: string;
    comingSoonNote: string;
  };
  navigation: {
    ctaLabel: string;
  };
  seo: {
    title: string;
    description: string;
  };
}

export const weddingConfig: WeddingConfig = {
  couple: {
    names: 'Fer y Guada',
    monogram: 'F&G',
  },
  event: {
    targetIsoDate: '2027-10-16T18:00:00-03:00',
    shortDate: '16.10.27',
    spacedDate: 'DD . MM . YYYY',
    locationSummary: 'Lugar a confirmar',
    calendarTitle: 'Casamiento Fer y Guada | DD.MM.YYYY',
    calendarDescription:
      'Guardá la fecha. Muy pronto compartiremos los detalles del lugar y horarios.',
  },
  hero: {
    eyebrow: 'Próximamente',
    imageAlt: 'Paisaje natural de bosque y lago con luz cálida de atardecer',
    comingSoonNote: 'Muy pronto compartiremos todos los detalles',
  },
  navigation: {
    ctaLabel: '¡Guardar fecha!',
  },
  seo: {
    title: 'Fer y Guada — 16.10.27',
    description: 'Fer y Guada — Guardá la fecha: 16 de octubre de 2027.',
  },
};
