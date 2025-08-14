import { notification } from "antd";
import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { positionsApiService } from "../positions-api-service";
import { POSITIONS_NOTIFICATIONS } from "../positions-notifications";
import { POSITIONS_KEYS } from "../positions-url";

import type { CreateUpdatePositionDto } from "../positions-types";

async function createPositionRequest(
  _url: string,
  { arg }: { arg: CreateUpdatePositionDto }
) {
  return positionsApiService.createPosition(arg);
}

async function updatePositionRequest(
  _url: string,
  { arg }: { arg: { id: number; data: CreateUpdatePositionDto } }
) {
  return positionsApiService.updatePosition(arg.id, arg.data);
}

async function deletePositionRequest(_url: string, { arg }: { arg: number }) {
  return positionsApiService.deletePosition(arg);
}

export const usePositionsMutations = () => {
  const { mutate } = useSWRConfig();

  const { trigger: createPosition } = useSWRMutation(
    POSITIONS_KEYS.createPosition,
    createPositionRequest,
    {
      onSuccess: () => {
        notification.success({
          message: POSITIONS_NOTIFICATIONS.createPositionSuccess,
        });
        mutate([POSITIONS_KEYS.getPositions]);
      },
      onError: () => {
        notification.error({
          message: POSITIONS_NOTIFICATIONS.createPositionError,
        });
      },
    }
  );

  const { trigger: updatePosition } = useSWRMutation(
    POSITIONS_KEYS.updatePosition,
    updatePositionRequest,
    {
      onSuccess: () => {
        notification.success({
          message: POSITIONS_NOTIFICATIONS.updatePositionSuccess,
        });
        mutate([POSITIONS_KEYS.getPositions]);
      },
      onError: () => {
        notification.error({
          message: POSITIONS_NOTIFICATIONS.updatePositionError,
        });
      },
    }
  );

  const { trigger: deletePosition } = useSWRMutation(
    POSITIONS_KEYS.deletePosition,
    deletePositionRequest,
    {
      onSuccess: () => {
        notification.success({
          message: POSITIONS_NOTIFICATIONS.deletePositionSuccess,
        });
        mutate([POSITIONS_KEYS.getPositions]);
      },
      onError: () => {
        notification.error({
          message: POSITIONS_NOTIFICATIONS.deletePositionError,
        });
      },
    }
  );

  return {
    createPosition,
    updatePosition,
    deletePosition,
  };
};
