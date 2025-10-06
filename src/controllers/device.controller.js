import DeviceService from "../services/device.service.js";

class DeviceController {

    async createDevice(req, reply) {

        const deviceData = req.body;
        const result = await DeviceService.createDevice(deviceData);

        reply.status(result.statusCode).send({ message: result.message, device: result.device });

    }

    async getDevices(req, reply) {

        const { id } = req.params;
        const result = await DeviceService.getDevices(id);

        reply.status(result.statusCode).send({ message: result.message, devices: result.devices });

    }

    async deleteDevice(req, reply) {

        const { id } = req.params;
        const result = await DeviceService.deleteDevice(id);

        reply.status(result.statusCode).send({ message: result.message });

    }

    async updateDevice(req, reply) {

        const { id } = req.params;
        const updatedDeviceData = req.body;

        const result = await DeviceService.updateDevice(id, updatedDeviceData);

        reply.status(result.statusCode).send({ message: result.message, device: result.device });
    }

}

export default  new DeviceController();