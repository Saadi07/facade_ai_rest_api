import model from "../database/models/index.js";
import { uploadFile, deleteFileFromBlob } from "../utilities/utils.js";
import { DeviceErrorHelper, BuildingErrorHelper, CommonErrorHelper } from "../helpers/errorHelper.js";
import {
    BLOB_BUILDING_CONTAINER
  } from "../config/vars.js";
class DeviceService {

    createDevice(deviceData) {
        return new Promise(async (done, reject) => {
            try {
                const { name, macAddress, buildingId, status, image } = deviceData;

                const existingDevice = await model.Device.findOne({
                    macAddress: macAddress?.value,
                });

                if (existingDevice) {
                    return reject(DeviceErrorHelper.DeviceNameAlreadyExist);
                }

                const existingName = await model.Device.findOne({ name: name?.value });

                if (existingName) {
                    return reject(DeviceErrorHelper.DeviceMacAlreadyExist);
                }

                let imageUrl = null;

                if (image) {
                    let containerName = BLOB_BUILDING_CONTAINER
                    imageUrl = await uploadFile(image, image.filename, name.value, containerName);
                }

                const device = new model.Device({
                    name: name?.value,
                    macAddress: macAddress?.value,
                    buildingId: buildingId?.value,
                    status: status?.value,
                    image: imageUrl,
                });

                const createdDevice = await device.save();

                return done({
                    statusCode: 201,
                    message: "Device created successfully",
                    device: createdDevice,
                });
            } catch (error) {
                console.log(error)
                return reject(CommonErrorHelper.InternalServerError());
            }
        });
    }

    getDevices(id) {
        return new Promise(async (done, reject) => {
            try {
                const devices = await model.Device.find({ buildingId: id });

                if (!devices || devices.length === 0) {
                    return reject(DeviceErrorHelper.DeviceNotFound());
                }

                return done({
                    statusCode: 200,
                    message: "Devices retrieved successfully",
                    devices: devices,
                });
            } catch (error) {
                console.log(error)
                return reject(CommonErrorHelper.InternalServerError());
            }
        });
    }

    deleteDevice(id) {
        return new Promise(async (done, reject) => {
            try {
                const device = await model.Device.findByIdAndDelete(id);

                if (!device) {
                    return reject(DeviceErrorHelper.DeviceNotFound());
                }

                if (device.image) {
                    let containerName = BLOB_BUILDING_CONTAINER
                  await deleteFileFromBlob(device.image, containerName);
                }

                return done({ statusCode: 200, message: "Device deleted successfully" });
            } catch (error) {
                console.log(error)
                return reject(CommonErrorHelper.InternalServerError());
            }
        });
    }

   updateDevice(id, updatedDeviceData) {
        return new Promise(async (done, reject) => {
            try {
                const { name, macAddress, buildingId, status, image } = updatedDeviceData;
                const device = await model.Device.findById(id);

                if (!device) {
                    return reject(DeviceErrorHelper.DeviceNotFound());
                }

                if (name) {
                    device.name = name?.value;
                }

                if (macAddress) {
                    device.macAddress = macAddress?.value;
                }

                if (buildingId) {
                    const buildingExists = await model.Building.findById({
                        _id: updatedDeviceData.buildingId.value,
                    });

                    if (buildingExists) {
                        device.buildingId = buildingId?.value;
                    } else {
                        return reject(BuildingErrorHelper.BuildingNotFound());
                    }
                }

                if (image) {
                    let containerName = BLOB_BUILDING_CONTAINER
                    if (device.image) {
                        await deleteFileFromBlob(device.image, containerName);
                    }
                    

                    device.image = await uploadFile(image, image.filename, device.name, containerName);
                }


                if (status) {
                    device.status = status?.value;
                }

                const updatedDevice = await device.save();

                return done({
                    statusCode: 200,
                    message: "Device updated successfully",
                    device: updatedDevice,
                });
            } catch (error) {
                console.log(error)
                return reject(CommonErrorHelper.InternalServerError());
            }
        });
    }

}

export default new DeviceService();