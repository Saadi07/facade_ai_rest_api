import ImageService from "../services/image.service.js";
import { ObjectId } from "mongodb";

class ImageController {
  async createImage(req, reply) {
    const imageData = req.body;
    const result = await ImageService.createImage(imageData);
    reply
      .status(result.statusCode)
      .send({ message: result.message, image: result.image });
  }

  async retrieveImages(req, reply) {
    const deviceId = req.params.deviceId;

    if (!deviceId || typeof deviceId !== "string") {
      reply.status(400).send({ error: "Invalid or missing deviceId" });
      return;
    }

    const result = await ImageService.retrieveImages(deviceId);
    reply
      .status(result.statusCode)
      .send({
        message: result.message,
        images: result.images,
        number_of_images: result.number_of_images,
      });
  }

  async retrieveImagesWithinDateRange(req, reply) {
    const deviceId = req.params.deviceId;
    let startDate = req.params.startDate;
    let endDate = req.params.endDate;
    let start_index = req.params.start_index;
    let end_index = req.params.end_index;
    let image_status = req.params.image_status;
    let prediction_switch = req.params.prediction_switch;

    if (!deviceId || typeof deviceId !== "string") {
      reply.status(400).send({ error: "Invalid or missing deviceId" });
      return;
    }

    try {
      startDate = new Date(startDate);
      endDate = new Date(endDate);
    } catch (error) {
      reply.status(400).send({ error: "Invalid date" });
    }

    const result = await ImageService.retrieveImagesWithinDateRange(
      deviceId,
      startDate,
      endDate,
      parseInt(start_index),
      parseInt(end_index),
      image_status,
      prediction_switch
    );
    reply
      .status(result.statusCode)
      .send({
        message: result.message,
        images: result.images,
        number_of_images: result.number_of_images,
      });
  }

  async updateImageStatus(req, reply) {
    const { imageId, newStatus } = req.body;

    if (!ObjectId.isValid(imageId)) {
      return reply.status(400).send({ message: "Invalid imageId" });
    }
    const result = await ImageService.updateImageStatus(imageId, newStatus);

    reply.status(result?.statusCode).send({
      message: result?.message,
      updatedImage: result?.updatedImage,
    });
  }

  async updateImage(req, reply) {
    const { imageId, camera_position, heading, pitch, roll } = req.query;
    if (!ObjectId.isValid(imageId)) {
      return reply
        .status(400)
        .send({ message: "Invalid imageId" });
    }
    let data = {
      "camera_position": camera_position,
      "heading": heading,
      "pitch": pitch,
      "roll": roll
    }
    const result = await ImageService.updateImage(imageId, data)
    reply.status(result?.statusCode).send({
      message: result?.message,
      updatedImage: result?.updatedImage
    });
  }

  async get_image_by_id(req, reply) {

    const imageId = req.params.imageId;
    if (!ObjectId.isValid(imageId)) {
      return reply
        .status(400)
        .send({ message: "Invalid imageId" });
    }
    const result = await ImageService.get_image_by_id(imageId)
    reply.status(result?.statusCode).send({
      message: result?.message,
      data: result?.data
    });
  }
}

export default new ImageController();