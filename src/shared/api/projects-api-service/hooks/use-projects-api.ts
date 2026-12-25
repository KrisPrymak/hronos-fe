import useSWR from "swr";

import { projectsApiService } from "../projects-api-service";
import { PROJECTS_KEYS } from "../projects-url";

export const useProjectsQuery = () => {
  const { data, isLoading, error, mutate } = useSWR([PROJECTS_KEYS.getProjects], () =>
    projectsApiService.getProjects()
  );

  return {
    isLoading,
    error,
    reload: mutate,
    projects: data,
  };
};

export const useProjectByIdQuery = (id: number) => {
  const { data, isLoading } = useSWR([PROJECTS_KEYS.getProjectById, id], () =>
    projectsApiService.getProjectById(id)
  );

  return {
    isLoading,
    project: data,
  };
};
