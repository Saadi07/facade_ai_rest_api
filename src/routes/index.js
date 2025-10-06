import userRoutes from "./auth.routes.js";
import buildingRoutes from "./building.routes.js"
import deviceRoutes from "./device.routes.js";
import imageRoutes from "./image.routes.js";

export default async fastify => {
  fastify.register(userRoutes, { prefix: '/v1/auth' });
  fastify.register(buildingRoutes, {prefix:'/v1/buildings'})
  fastify.register(deviceRoutes, {prefix:'/v1/devices'})
  fastify.register(imageRoutes, {prefix:'/v1/images'})
};