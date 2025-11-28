import axios from "axios";

import type { Holiday } from "./holidays-types";

const HOLIDAYS_API_URL = "https://date.nager.at/api/v3";

// Fallback данные для российских праздников на 2024-2026 годы
const FALLBACK_HOLIDAYS: Record<number, Holiday[]> = {
  2024: [
    { date: "2024-01-01", localName: "Новый год", name: "New Year's Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2024-01-02", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2024-01-03", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2024-01-04", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2024-01-05", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2024-01-08", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2024-01-07", localName: "Рождество Христово", name: "Orthodox Christmas", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2024-02-23", localName: "День защитника Отечества", name: "Defender of the Fatherland Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2024-03-08", localName: "Международный женский день", name: "International Women's Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2024-05-01", localName: "День Труда", name: "Labour Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2024-05-09", localName: "День Победы", name: "Victory Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2024-06-12", localName: "День России", name: "Russia Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2024-11-04", localName: "День народного единства", name: "Unity Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
  ],
  2025: [
    { date: "2025-01-01", localName: "Новый год", name: "New Year's Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-01-02", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-01-03", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-01-04", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-01-05", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-01-06", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-01-07", localName: "Рождество Христово", name: "Orthodox Christmas", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-01-08", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-02-23", localName: "День защитника Отечества", name: "Defender of the Fatherland Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-03-08", localName: "Международный женский день", name: "International Women's Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-05-01", localName: "День Труда", name: "Labour Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-05-09", localName: "День Победы", name: "Victory Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-06-12", localName: "День России", name: "Russia Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2025-11-04", localName: "День народного единства", name: "Unity Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
  ],
  2026: [
    { date: "2026-01-01", localName: "Новый год", name: "New Year's Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-01-02", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-01-03", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-01-04", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-01-05", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-01-06", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-01-07", localName: "Рождество Христово", name: "Orthodox Christmas", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-01-08", localName: "Новогодние каникулы", name: "New Year Holiday", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-02-23", localName: "День защитника Отечества", name: "Defender of the Fatherland Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-03-08", localName: "Международный женский день", name: "International Women's Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-05-01", localName: "День Труда", name: "Labour Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-05-09", localName: "День Победы", name: "Victory Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-06-12", localName: "День России", name: "Russia Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
    { date: "2026-11-04", localName: "День народного единства", name: "Unity Day", countryCode: "RU", fixed: true, global: true, counties: null, launchYear: null, types: ["Public"] },
  ],
};

export const holidaysApiService = {
  getPublicHolidays: async (year: number, countryCode = "RU"): Promise<Holiday[]> => {
    try {
      const response = await axios.get<Holiday[]>(
        `${HOLIDAYS_API_URL}/PublicHolidays/${year}/${countryCode}`,
        {
          timeout: 5000, // Timeout через 5 секунд
        }
      );
      return response.data;
    } catch (error) {
      // Если API недоступен, используем fallback данные
      console.warn("Holidays API недоступен, используем fallback данные", error);
      return FALLBACK_HOLIDAYS[year] || FALLBACK_HOLIDAYS[2025] || [];
    }
  },
};

