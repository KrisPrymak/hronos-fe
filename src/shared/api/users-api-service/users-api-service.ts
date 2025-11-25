import { BaseApiService } from "../base-api-service/base-api-service";

import { USERS_URL } from "./users-url";

import type { User, CreateUserDto, UpdateUserDto } from "./users-types";

class UsersApiService extends BaseApiService {
  async getUsers(params?: { page?: number; limit?: number }) {
    // TODO: Починить на беке приходит просто массив, а не постранично
    return this.get<User[]>(USERS_URL.users, params);
  }

  async getUserById(id: string) {
    return this.get<User>(USERS_URL.userById(id));
  }

  async updateUser(id: string, user: UpdateUserDto) {
    return this.put<User>(USERS_URL.userById(id), user);
  }

  async deleteUser(id: string) {
    return this.delete<void>(USERS_URL.userById(id));
  }

  async createUser(user: CreateUserDto) {
    const formData = new FormData();

    formData.append("name", user.name);
    formData.append("email", user.email);
    formData.append("departmentId", user.departmentId);
    formData.append("positionId", user.positionId);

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
