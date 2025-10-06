import BuildingController from "../controllers/building.controller.js";
import { authenticate, isAdmin } from "../middlewares/auth.js";

export default async function building_routes(fastify) {
  const buildingController = new BuildingController();
  fastify.post(
    "/",
    { preHandler: [authenticate, isAdmin] },
    buildingController.createBuilding
  );

  fastify.put(
    "/:id",
    { preHandler: [authenticate, isAdmin] },
    buildingController.updateBuilding
  );

  fastify.delete(
    "/:id",
    { preHandler: [authenticate, isAdmin] },
    buildingController.deleteBuilding
  );

  fastify.get(
    "/info/:id",
    { preHandler: [authenticate] },
    buildingController.getBuilding
  );

  fastify.get(
    "/:id",
    { preHandler: [authenticate] },
    buildingController.getBuildings
  );
}
