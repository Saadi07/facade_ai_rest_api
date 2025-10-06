import DeviceController from "../controllers/device.controller.js";
import { authenticate, isAdmin } from "../middlewares/auth.js";

export default async function deviceRoutes(fastify) {
  fastify.post(
    "/",
    { preHandler: [authenticate, isAdmin] },
    DeviceController.createDevice
  );

  fastify.get(
    "/:id",
    { preHandler: [authenticate] },
    DeviceController.getDevices
  );

  fastify.delete(
    "/:id",
    { preHandler: [authenticate, isAdmin] },
    DeviceController.deleteDevice
  );

  fastify.put(
    "/:id",
    { preHandler: [authenticate, isAdmin] },
    DeviceController.updateDevice
  );
}
