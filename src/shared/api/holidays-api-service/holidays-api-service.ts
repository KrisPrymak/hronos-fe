import axios from "axios";

import type { Holiday } from "./holidays-types";

const HOLIDAYS_API_URL = "https://date.nager.at/api/v3";

export const holidaysApiService = {
  getPublicHolidays: async (year: number, countryCode = "RU"): Promise<Holiday[]> => {
    const response = await axios.get<Holiday[]>(
      `${HOLIDAYS_API_URL}/PublicHolidays/${year}/${countryCode}`
    );
    return response.data;
  },
};

