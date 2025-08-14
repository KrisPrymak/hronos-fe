import { BaseApiService } from "../base-api-service/base-api-service";

import { POSITIONS_URL } from "./positions-url";

import type { CreateUpdatePositionDto, Position } from "./positions-types";

class PositionsApiService extends BaseApiService {
  async getPositions() {
    return this.get<Position[]>(POSITIONS_URL.positions);
  }

  async getPositionById(id: number) {
    return this.get<Position>(POSITIONS_URL.positionById(id));
  }

  async updatePosition(id: number, position: CreateUpdatePositionDto) {
    return this.put<void>(POSITIONS_URL.positionById(id), position);
  }

  async deletePosition(id: number) {
    return this.delete<void>(POSITIONS_URL.positionById(id));
  }

  async createPosition(position: CreateUpdatePositionDto) {
    return this.post<void>(POSITIONS_URL.positions, position);
  }
}

export const positionsApiService = new PositionsApiService();
