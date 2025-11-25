import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { positionsApiService } from "../positions-api-service";
import { POSITIONS_NOTIFICATIONS } from "../positions-notifications";
import { POSITIONS_KEYS } from "../positions-url";

import type { CreateUpdatePositionDto } from "../positions-types";

import { getNotificationApi } from "@/shared/helpers/utils/notification-api";
import { extractErrorMessage } from "@/shared/helpers/utils/notification-helper";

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
  const notificationApi = getNotificationApi();

  const { trigger: createPosition } = useSWRMutation(
    POSITIONS_KEYS.createPosition,
    createPositionRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: POSITIONS_NOTIFICATIONS.createPositionSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([POSITIONS_KEYS.getPositions]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          POSITIONS_NOTIFICATIONS.createPositionError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при создании должности",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: updatePosition } = useSWRMutation(
    POSITIONS_KEYS.updatePosition,
    updatePositionRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: POSITIONS_NOTIFICATIONS.updatePositionSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([POSITIONS_KEYS.getPositions]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          POSITIONS_NOTIFICATIONS.updatePositionError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при обновлении должности",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: deletePosition } = useSWRMutation(
    POSITIONS_KEYS.deletePosition,
    deletePositionRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: POSITIONS_NOTIFICATIONS.deletePositionSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([POSITIONS_KEYS.getPositions]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          POSITIONS_NOTIFICATIONS.deletePositionError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при удалении должности",
          placement: "topLeft",
          duration: 4.5,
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
