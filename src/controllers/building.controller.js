import BuildingService from "../services/building.service.js";

class BuildingController {

    async createBuilding(req, reply) {
        const buildingData = req.body;
        const result = await BuildingService.createBuilding(buildingData);
        reply
            .status(result.statusCode)
            .send({ message: result.message, building: result.building });
    }

    async updateBuilding(req, reply) {
        const {id } = req.params;
        const buildingData = req.body;

        const result = await BuildingService.updateBuilding(id, buildingData);
        reply
            .status(result.statusCode)
            .send({ error: result.message, building: result.building });
    }

    async deleteBuilding(req, reply) {
        const { id } = req.params;
        const result = await BuildingService.deleteBuilding(id);
        reply.status(result.statusCode).send({ message: result.message });
    }

    async getBuilding(req, reply) {
        const { id } = req.params;

        const result = await BuildingService.getBuilding(id);
        reply
            .status(result.statusCode)
            .send({ message: result.message, buildings: result.buildings });
    }

    async getBuildings(req, reply) {
        const { id } = req.params;
        const result = await BuildingService.getBuildings(id);
        reply
            .status(result.statusCode)
            .send({ message: result.message, buildings: result.buildings });
    }
}

export default BuildingController;