export const PROJECTS_URL = {
  projects: "/projects",
  projectById: (id: number) => `/projects/${id}`,
};

export const PROJECTS_KEYS = {
  getProjects: "getProjects",
  getProjectById: "getProjectById",
  updateProject: "updateProject",
  deleteProject: "deleteProject",
  createProject: "createProject",
};
