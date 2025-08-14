import { notification } from "antd";
import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { projectsApiService } from "../projects-api-service";
import { PROJECTS_NOTIFICATIONS } from "../projects-notifications";
import { PROJECTS_KEYS } from "../projects-url";

import type { CreateUpdateProjectDto } from "../projects-types";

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

  const { trigger: createProject } = useSWRMutation(
    PROJECTS_KEYS.createProject,
    createProjectRequest,
    {
      onSuccess: () => {
        notification.success({
          message: PROJECTS_NOTIFICATIONS.createProjectSuccess,
        });
        mutate([PROJECTS_KEYS.getProjects]);
      },
      onError: () => {
        notification.error({
          message: PROJECTS_NOTIFICATIONS.createProjectError,
        });
      },
    }
  );

  const { trigger: updateProject } = useSWRMutation(
    PROJECTS_KEYS.updateProject,
    updateProjectRequest,
    {
      onSuccess: () => {
        notification.success({
          message: PROJECTS_NOTIFICATIONS.updateProjectSuccess,
        });
        mutate([PROJECTS_KEYS.getProjects]);
      },
      onError: () => {
        notification.error({
          message: PROJECTS_NOTIFICATIONS.updateProjectError,
        });
      },
    }
  );

  const { trigger: deleteProject } = useSWRMutation(
    PROJECTS_KEYS.deleteProject,
    deleteProjectRequest,
    {
      onSuccess: () => {
        notification.success({
          message: PROJECTS_NOTIFICATIONS.deleteProjectSuccess,
        });
        mutate([PROJECTS_KEYS.getProjects]);
      },
      onError: () => {
        notification.error({
          message: PROJECTS_NOTIFICATIONS.deleteProjectError,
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
