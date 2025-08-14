export type Position = {
  id: number;
  name: string;
  description: string;
};

export type CreateUpdatePositionDto = Omit<Position, "id">;
