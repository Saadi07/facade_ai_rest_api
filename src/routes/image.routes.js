import ImageController from "../controllers/image.controller.js";
import { authenticate, isAdmin } from "../middlewares/auth.js";

export default async function imageRoutes(fastify) {

  fastify.post("/create_image", ImageController.createImage);

  fastify.get(
    "/get_image/:imageId",
    { preHandler: [authenticate] },
    ImageController.get_image_by_id
  );

  fastify.get(
    "/get_images/:deviceId",
    { preHandler: [authenticate] },
    ImageController.retrieveImages
  );

  fastify.get(
    "/get_images_by_date/:deviceId/:startDate/:endDate/:start_index/:end_index/:image_status/:prediction_switch",
    { preHandler: [authenticate] },
    ImageController.retrieveImagesWithinDateRange
  );

  fastify.put(
    "/update_image_status",
    { preHandler: [authenticate, isAdmin] },
    ImageController.updateImageStatus
  );

  fastify.get(
    "/update_image_GIS_v1",
    // { preHandler: [third_party_auth] },
    ImageController.updateImage
  );
}
