export const USERS_URL = {
  users: "/users",
  userById: (id: string) => `/users/${id}`,
};

export const USERS_KEYS = {
  getUsers: "getUsers",
  getUserById: "getUserById",
  updateUser: "updateUser",
  deleteUser: "deleteUser",
  createUser: "createUser",
};
