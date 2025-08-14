export const DEPARTMENTS_URL = {
  departments: "/departments",
  departmentById: (id: number) => `/departments/${id}`,
};

export const DEPARTMENTS_KEYS = {
  getDepartments: "getDepartments",
  getDepartmentById: "getDepartmentById",
  updateDepartment: "updateDepartment",
  deleteDepartment: "deleteDepartment",
  createDepartment: "createDepartment",
};
