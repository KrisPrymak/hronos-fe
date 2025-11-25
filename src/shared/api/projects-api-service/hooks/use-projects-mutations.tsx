import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { projectsApiService } from "../projects-api-service";
import { PROJECTS_NOTIFICATIONS } from "../projects-notifications";
import { PROJECTS_KEYS } from "../projects-url";

import type { CreateUpdateProjectDto } from "../projects-types";

import { getNotificationApi } from "@/shared/helpers/utils/notification-api";
import { extractErrorMessage } from "@/shared/helpers/utils/notification-helper";

async function createProjectRequest(
  _url: string,
  { arg }: { arg: CreateUpdateProjectDto }
) {
  return projectsApiService.createProject(arg);
}

async function updateProjectRequest(
  _url: string,
  { arg }: { arg: { id: number; data: CreateUpdateProjectDto } }
) {
  return projectsApiService.updateProject(arg.id, arg.data);
}

async function deleteProjectRequest(_url: string, { arg }: { arg: number }) {
  return projectsApiService.deleteProject(arg);
}

export const useProjectsMutations = () => {
  const { mutate } = useSWRConfig();
  const notificationApi = getNotificationApi();

  const { trigger: createProject } = useSWRMutation(
    PROJECTS_KEYS.createProject,
    createProjectRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: PROJECTS_NOTIFICATIONS.createProjectSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([PROJECTS_KEYS.getProjects]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          PROJECTS_NOTIFICATIONS.createProjectError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при создании проекта",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: updateProject } = useSWRMutation(
    PROJECTS_KEYS.updateProject,
    updateProjectRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: PROJECTS_NOTIFICATIONS.updateProjectSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([PROJECTS_KEYS.getProjects]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          PROJECTS_NOTIFICATIONS.updateProjectError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при обновлении проекта",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: deleteProject } = useSWRMutation(
    PROJECTS_KEYS.deleteProject,
    deleteProjectRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: PROJECTS_NOTIFICATIONS.deleteProjectSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([PROJECTS_KEYS.getProjects]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          PROJECTS_NOTIFICATIONS.deleteProjectError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при удалении проекта",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  return {
    createProject,
    updateProject,
    deleteProject,
  };
};
