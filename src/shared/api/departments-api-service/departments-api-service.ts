import { BaseApiService } from "../base-api-service/base-api-service";

import { DEPARTMENTS_URL } from "./departments-url";

import type {
  CreateUpdateDepartmentDto,
  Department,
} from "./departments-types";

class DepartmentsApiService extends BaseApiService {
  async getDepartments() {
    return this.get<Department[]>(DEPARTMENTS_URL.departments);
  }

  async getDepartmentById(id: number) {
    return this.get<Department>(DEPARTMENTS_URL.departmentById(id));
  }

  async updateDepartment(id: number, department: CreateUpdateDepartmentDto) {
    return this.put<void>(DEPARTMENTS_URL.departmentById(id), department);
  }

  async deleteDepartment(id: number) {
    return this.delete<void>(DEPARTMENTS_URL.departmentById(id));
  }

  async createDepartment(department: CreateUpdateDepartmentDto) {
    return this.post<void>(DEPARTMENTS_URL.departments, department);
  }
}

export const departmentsApiService = new DepartmentsApiService();
