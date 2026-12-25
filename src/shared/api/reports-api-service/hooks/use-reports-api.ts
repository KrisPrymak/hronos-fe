import useSWR from "swr";

import { reportsApiService } from "../reports-api-service";
import { REPORTS_KEYS } from "../reports-url";

export const useUsersCsvQuery = () => {
  const { data, isLoading } = useSWR([REPORTS_KEYS.getUsersCsv], () =>
    reportsApiService.getUsersCsv()
  );

  return {
    isLoading,
    usersCsv: data,
  };
};

export const useUsersJsonQuery = () => {
  const { data, isLoading, error } = useSWR([REPORTS_KEYS.getUsersJson], () =>
    reportsApiService.getUsersJson()
  );

  return {
    isLoading,
    error,
    usersJson: data,
  };
};

export const useProjectsCsvQuery = () => {
  const { data, isLoading } = useSWR([REPORTS_KEYS.getProjectsCsv], () =>
    reportsApiService.getProjectsCsv()
  );

  return {
    isLoading,
    projectsCsv: data,
  };
};

export const useProjectsJsonQuery = () => {
  const { data, isLoading, error } = useSWR([REPORTS_KEYS.getProjectsJson], () =>
    reportsApiService.getProjectsJson()
  );

  return {
    isLoading,
    error,
    projectsJson: data,
  };
};

export const useFeedbackCsvQuery = () => {
  const { data, isLoading } = useSWR([REPORTS_KEYS.getFeedbackCsv], () =>
    reportsApiService.getFeedbackCsv()
  );

  return {
    isLoading,
    feedbackCsv: data,
  };
};

export const useFeedbackJsonQuery = () => {
  const { data, isLoading, error } = useSWR([REPORTS_KEYS.getFeedbackJson], () =>
    reportsApiService.getFeedbackJson()
  );

  return {
    isLoading,
    error,
    feedbackJson: data,
  };
};
