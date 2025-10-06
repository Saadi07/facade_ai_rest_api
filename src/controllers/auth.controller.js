import AuthService from "../services/auth.service.js";

class AuthController {

  async registerUser(req, reply){
    const userData = req.body;
    const result = await AuthService.registerUser(userData);
    reply.status(result.statusCode).send({ message: result.message, data: result.data });
  }

  async createClient(req, reply){
    const userData = req.body;
    const result = await AuthService.createClient(userData);
    reply.status(result.statusCode).send({ message: result.message, data: result.data });
  }

  async  loginUser(req, reply){ 
    const { email, password } = req.body;
    const result = await AuthService.loginUser(email, password);
    reply.status(result.statusCode).send({ message: result.message, data: result.data });
  }

  async  forgetPassword(req, reply) {
    const { email } = req.body;
    const result = await AuthService.forgetPassword(email);
    reply.status(result.statusCode).send({ message: result.message, data: result.data });
  }

  async  resetPassword(req, reply){
    let {email} = req.user; 
    const userData = {...req.body, email};
    const result = await AuthService.resetPassword(userData);
    reply.status(result.statusCode).send({ message: result.message, data: result.data });
  }

  async  changePassword (req, reply){
    const { email } = req.user;
    const userData = { ...req.body, email };
      const result = await AuthService.changePassword(userData);
      reply.status(result.statusCode).send({ message: result.message, data: result.data });
  }

  async  updateProfile(req, reply){
    const { userId } = req.user;
    const userData = req.body;
    const result = await AuthService.updateProfile(userData, userId);
    reply.status(result.statusCode).send({ message: result.message});
  }


 async deleteAccount(req, reply){
    const { userId } = req.user;
    const result = await AuthService.deleteAccount(userId);
    reply.status(result.statusCode).send({ message: result.message, data: result.data });
  }
}

export default new AuthController();