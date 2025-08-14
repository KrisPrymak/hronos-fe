import { BaseApiService } from "../base-api-service/base-api-service";

import { PROJECTS_URL } from "./projects-url";

import type { CreateUpdateProjectDto, Project } from "./projects-types";

class ProjectsApiService extends BaseApiService {
  async getProjects() {
    return this.get<Project[]>(PROJECTS_URL.projects);
  }

  async getProjectById(id: number) {
    return this.get<Project>(PROJECTS_URL.projectById(id));
  }

  async updateProject(id: number, project: CreateUpdateProjectDto) {
    return this.put<void>(PROJECTS_URL.projectById(id), project);
  }

  async deleteProject(id: number) {
    return this.delete<void>(PROJECTS_URL.projectById(id));
  }

  async createProject(project: CreateUpdateProjectDto) {
    return this.post<void>(PROJECTS_URL.projects, project);
  }
}

export const projectsApiService = new ProjectsApiService();
