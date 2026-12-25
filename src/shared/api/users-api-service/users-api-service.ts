import { BaseApiService } from "../base-api-service/base-api-service";

import { USERS_URL } from "./users-url";

import type { User, UserPage, CreateUserDto, UpdateUserDto } from "./users-types";

class UsersApiService extends BaseApiService {
  async getUsers() {
    return this.get<User[]>(USERS_URL.users);
  }

  async getUsersPage(page: number, limit: number) {
    return this.get<UserPage>(USERS_URL.users, { page, limit });
  }

  async getUserById(id: string) {
    return this.get<User>(USERS_URL.userById(id));
  }

  async updateUser(id: string, user: UpdateUserDto) {
    // Если есть файл, отправляем FormData
    if (user.file) {
      const formData = new FormData();

      if (user.name) {
        formData.append("name", user.name);
      }
      if (user.email) {
        formData.append("email", user.email);
      }
      if (user.departmentId) {
        formData.append("departmentId", user.departmentId);
      }
      if (user.positionId) {
        formData.append("positionId", user.positionId);
      }
      formData.append("file", user.file);

      // Axios автоматически установит Content-Type для FormData
      return this.put<User>(USERS_URL.userById(id), formData);
    }

    // Иначе отправляем обычный JSON
    return this.put<User>(USERS_URL.userById(id), user);
  }

  async deleteUser(id: string) {
    return this.delete<void>(USERS_URL.userById(id));
  }

  async createUser(user: CreateUserDto) {
    const formData = new FormData();

    formData.append("name", user.name);
    formData.append("email", user.email);
    formData.append("password", user.password);
    formData.append("departmentId", user.departmentId);
    formData.append("positionId", user.positionId);
    if (user.role) {
      formData.append("role", user.role);
    }

    if (user.file) {
      formData.append("file", user.file);
    }

    return this.post<User>(USERS_URL.users, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  }
}

export const usersApiService = new UsersApiService();
