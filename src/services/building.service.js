import model from "../database/models/index.js";
import { uploadFile, deleteFileFromBlob } from "../utilities/utils.js";
import { UserErrorHelper, CommonErrorHelper, BuildingErrorHelper } from "../helpers/errorHelper.js";
import {
    BLOB_BUILDING_CONTAINER
  } from "../config/vars.js";

class BuildingService {

    createBuilding(buildingData) {
        return new Promise(async (done, reject) => {
            try {
                const { name, clientId, devices, location, image } = buildingData;

                const clientExists = await model.User.findOne({
                    _id: clientId.value,
                    role: "client",
                });
                if (!clientExists) {
                    return reject(UserErrorHelper.ClientNotFound());
                }

                const existingBuilding = await model.Building.findOne({
                    name: name.value,
                    clientId: clientId.value,
                });
                if (existingBuilding) {
                    return reject(BuildingErrorHelper.BuildingNameAlreadyExist());
                }

                let imageUrl = null;

                if (image) {
                    let containerName = BLOB_BUILDING_CONTAINER
                    imageUrl = await uploadFile(image, image.filename, name.value, containerName);
                }

                const newBuilding = new model.Building({
                    name: name.value,
                    created_at: new Date(),
                    image: imageUrl,
                    clientId: clientId.value,
                    devices: JSON.parse(devices.value) || [],
                    location: JSON.parse(location.value) || [],
                });

                const createdBuilding = await newBuilding.save();

                return done({
                    statusCode: 201,
                    message: "Building created successfully",
                    building: createdBuilding,
                });
            } catch (error) {
                console.log(error)
                return reject(CommonErrorHelper.InternalServerError());
            }
        });
    }

    updateBuilding(id, buildingData) {
        return new Promise(async (done, reject) => {
            try {
                
                const { name, location, image } = buildingData;
                const building = await model.Building.findById(id);
                if (!building) {
                    return reject(BuildingErrorHelper.BuildingNotFound());
                }

                if (image) {
                    if (building.image) {
                      await deleteFileFromBlob(building.image);
                    }
                    let containerName = BLOB_BUILDING_CONTAINER
                    building.image = await uploadFile(image, image.filename, building.name, containerName);
                }

                if (name) {
                    building.name = name.value;
                }

                if (location) {
                    building.location = JSON.parse(location.value);
                }

                const updatedBuilding = await building.save();

                return done({
                    statusCode: 200,
                    message: "Building updated successfully",
                    building: updatedBuilding,
                });
            } catch (error) {
                console.log(error)
                return reject(CommonErrorHelper.InternalServerError());
            }
        });
    }

  deleteBuilding(id) {
        return new Promise(async (done, reject) => {
            try {
                const building = await model.Building.findById(id);
                if (!building) {
                    return reject(BuildingErrorHelper.BuildingNotFound());
                }

                if (building.image) {
                    let containerName = BLOB_BUILDING_CONTAINER
                  await deleteFileFromBlob(building.image, containerName);
                }

                await model.Building.findByIdAndDelete(id);
                return done({ statusCode: 200, message: "Building deleted successfully" });
            } catch (error) {
                console.log(error)
                return reject(CommonErrorHelper.InternalServerError());
            }
        });
    }

   getBuilding(id) {
        return new Promise(async (done, reject) => {
            try {
                const Building = await model.Building.findById(id);

                if (!Building || Building.length === 0) {
                    return reject(BuildingErrorHelper.BuildingNotFound());
                }

                return done({
                    statusCode: 200,
                    message: "Building retrieved successfully",
                    Building: Building,
                });
            } catch (error) {
                console.log(error)
                return reject(CommonErrorHelper.InternalServerError());
            }
        });
    }

    getBuildings(id) {
        return new Promise(async (done, reject) => {
            try {
                const Building = await model.Building.find({ clientId: id });

                if (!Building || Building.length === 0) {
                    return reject(BuildingErrorHelper.BuildingNotFound());
                }

                const BuildingWithDevicesCount = await Promise.all(Building.map(async (building) => {
                    const devicesCount = await model.Device.countDocuments({ buildingId: building._id });
                    return {
                        _id: building._id,
                        name: building.name,
                        image: building.image,
                        location: building.location,
                        totaldevices: devicesCount,
                    };
                }));

                return done({
                    statusCode: 200,
                    message: "Building retrieved successfully",
                    buildings: BuildingWithDevicesCount,
                });
            } catch (error) {
                console.log(error)
                return reject(CommonErrorHelper.InternalServerError());
            }
        });
    }

}

export default new BuildingService();