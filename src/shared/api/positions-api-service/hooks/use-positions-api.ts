import useSWR from "swr";

import { positionsApiService } from "../positions-api-service";
import { POSITIONS_KEYS } from "../positions-url";

export const usePositionsQuery = () => {
  const { data, isLoading } = useSWR([POSITIONS_KEYS.getPositions], () =>
    positionsApiService.getPositions()
  );

  return {
    isLoading,
    positions: data,
  };
};

export const usePositionByIdQuery = (id: number) => {
  const { data, isLoading } = useSWR([POSITIONS_KEYS.getPositionById, id], () =>
    positionsApiService.getPositionById(id)
  );

  return {
    isLoading,
    position: data,
  };
};
