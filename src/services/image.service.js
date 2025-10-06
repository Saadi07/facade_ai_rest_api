import model from "../database/models/index.js";
import { DeviceErrorHelper, ImageErrorHelper, CommonErrorHelper } from "../helpers/errorHelper.js";

class ImageService {

  createImage(imageData) {
    return new Promise(async (done, reject) => {
      try {
        const { macAddress, sensorData, predictions, predictedImageUrl, rawImageUrl, thumbnailUrl } = imageData;

        const existingDevice = await model.Device.find({ macAddress: macAddress });

        if (!existingDevice) {
          return reject(DeviceErrorHelper.DeviceNotFound());
        }

        const newImage = new model.Image({
          macAddress: macAddress,
          sensorData: sensorData,
          predictions: predictions,
          predictedImageUrl: predictedImageUrl,
          rawImageUrl: rawImageUrl,
          thumbnailUrl: thumbnailUrl,
          status: "NR",
        });

        const savedImage = await newImage.save();

        return done({
          statusCode: 201,
          message: "Image saved to the database successfully",
          image: savedImage,
        });
      }catch (error) {
        console.log(error)
        return reject(CommonErrorHelper.InternalServerError());
    }
    });
  }

  retrieveImages(macAddress) {
    return new Promise(async (done, reject) => {
      try {
        let previousTwoDays = new Date();
        previousTwoDays.setDate(previousTwoDays.getDate() - 2);
        let images = await model.Image.find({
          macAddress: macAddress, createdAt: {
            $gte: previousTwoDays.toString(),
          }
        });
        const number_of_images = images.length
        return done({
          statusCode: 200,
          message: "Images retrieved successfully",
          images,
          number_of_images
        });
      } catch (error) {
        console.log(error)
        return reject(CommonErrorHelper.InternalServerError());
    }
    });
  }


  retrieveImagesWithinDateRange(macAddress, startDate, endDate, start_index, end_index, image_status, prediction_switch) {
    return new Promise(async (done, reject) => {
      try {
        let images = null

        if (parseInt(prediction_switch) == 1) {
          images = await model.Image.find({
            macAddress: macAddress, status: image_status, predictions: { "$not": { "$size": 0 } }, createdAt: {
              $gte: startDate,
              $lte: endDate
            }
          });
        }
        else {
          images = await model.Image.find({
            macAddress: macAddress, status: image_status, createdAt: {
              $gte: startDate,
              $lte: endDate
            }
          });
        }


        const number_of_images = images.length

        if (number_of_images != 0) {
          images = images.slice(start_index, end_index)
        }

        return done({
          statusCode: 200,
          message: "Images retrieved successfully",
          images,
          number_of_images
        });

      }catch (error) {
        console.log(error)
        return reject(CommonErrorHelper.InternalServerError());
    }
    });
  }

  updateImageStatus(_id, status) {
    return new Promise(async (done, reject) => {
      try {
        // Assuming Image is your Mongoose model
        const existingImage = await model.Image.findByIdAndUpdate(
          _id,
          { status },
          { new: true }
        );

        if (!existingImage) {
          return reject(ImageErrorHelper.ImageNotFound());
        }

        return done({
          statusCode: 200,
          message: "Image document updated successfully",
          updatedImage: existingImage,
        });
      }catch (error) {
        console.log(error)
        return reject(CommonErrorHelper.InternalServerError());
    }
    });
  }


  updateImage(id, data) {
    return new Promise(async (done, reject) => {
      try {
        // Assuming Image is your Mongoose model
        const response = await model.Image.findOneAndUpdate(
          { _id: id }, // Find the Image object by imageId
          { $set: data }, // Update the Image object with the rest of the body
          { new: true } // Return the updated document
        )



        return done({
          statusCode: 200,
          message: "Image document updated successfully",
          updatedImage: response,
        });
      }catch (error) {
        console.log(error)
        return reject(CommonErrorHelper.InternalServerError());
    }
    });
  }

  get_image_by_id(id) {
    return new Promise(async (done, reject) => {
      try {
        const response = await model.Image.findOne({ _id: id })
        return done({
          statusCode: 200,
          message: "Image document fetched successfully",
          data: response,
        });
      }
      catch (error) {
        console.log(error)
        return reject(CommonErrorHelper.InternalServerError());
    }
    });
  }

}

export default new ImageService();