import useSWR from "swr";

import { holidaysApiService } from "../holidays-api-service";

export const useHolidaysQuery = (year: number) => {
  const { data, error, isLoading } = useSWR(
    `/holidays/${year}`,
    () => holidaysApiService.getPublicHolidays(year),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    }
  );

  return {
    holidays: data,
    isLoading,
    error,
  };
};

