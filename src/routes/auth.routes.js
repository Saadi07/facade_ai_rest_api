import AuthController from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/auth.js";
import requestSchema from "../schemas/index.js";

export default async function authRoutes(fastify) {

  fastify.post(
    "/create-client",
    {
      schema: requestSchema.signupSchema,
    },
    AuthController.createClient
  );

  fastify.post(
    "/register",
    {
      schema: requestSchema.signupSchema,
    },
    AuthController.registerUser
  );

  fastify.post(
    "/login",
    {
      schema: requestSchema.loginSchema,
    },
    AuthController.loginUser
  );

  fastify.post(
    "/forget-password",
    {
      schema: requestSchema.forgetPasswordSchema,
    },
    AuthController.forgetPassword
  );

  fastify.post(
    "/reset-password",
    {
      schema: requestSchema.resetPasswordSchema,
      preHandler: [authenticate],
    },
    AuthController.resetPassword
  );

  fastify.post(
    "/change-password",
    {
      schema: requestSchema.changePasswordSchema,
      preHandler: [authenticate],
    },
    AuthController.changePassword
  );

  fastify.put(
    "/update-profile",
    {
      // schema: requestSchema.updateProfileSchema,
      preHandler: [authenticate],
    },
    AuthController.updateProfile
  );

}
