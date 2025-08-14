export const POSITIONS_URL = {
  positions: "/positions",
  positionById: (id: number) => `/positions/${id}`,
};

export const POSITIONS_KEYS = {
  getPositions: "getPositions",
  getPositionById: "getPositionById",
  updatePosition: "updatePosition",
  deletePosition: "deletePosition",
  createPosition: "createPosition",
};
