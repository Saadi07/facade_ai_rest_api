import bcrypt from "bcrypt";
import {
  uploadFile,
  deleteFileFromBlob,
  sendEmail,
  generateToken
} from "../utilities/utils.js";
import model from "../database/models/index.js";
import {
  VERIFY_EMAIL_REDIRECTURL,
  RESET_REDIRECTURL,
  EMAIL_TEMPLATE,
  RESET_TEMPLATE,
} from "../config/vars.js";
import { UserErrorHelper, CommonErrorHelper } from "../helpers/errorHelper.js";

class AuthService {

  registerUser(userData) {
    return new Promise(async (done, reject) => {
      const { firstName, lastName, email, password } = userData;
      try {
        const existingUser = await model.User.findOne({ email: email });

        if (existingUser) {
          return reject(UserErrorHelper.EmailAlreadyExists());
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new model.User({
          firstName: firstName,
          lastName: lastName,
          password: hashedPassword,
          email: email,
          role: "admin"
        });

        await user.save();

        let data = user.toObject();

        if (data.hasOwnProperty("password")) {
          delete data.password;
        }
        return done({
          statusCode: 201,
          message: "User Created Successfully!",
          data: data,
        });
      } catch (error) {
        console.log(error)
        return reject(CommonErrorHelper.InternalServerError());
      }
    });
  }

  createClient(userData) {
    return new Promise(async (done, reject) => {
      const { firstName, lastName, email, password, companyName, location } = userData;
      try {
        const existingUser = await model.User.findOne({ email: email });

        if (existingUser) {
          return reject(UserErrorHelper.EmailAlreadyExists());
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new model.User({
          firstName: firstName,
          lastName: lastName,
          password: hashedPassword,
          email: email,
          companyName: companyName,
          location: location,
          role: "client"
        });

        await user.save();

        const subject = "Facade AI Account Credentials";
        const body = EMAIL_TEMPLATE.replace(/email/g, email).replace(
          /password/g,
          password
        );

        await sendEmail(email, subject, body);

        let data = user.toObject();

        if (data.hasOwnProperty("password")) {
          delete data.password;
        }
        return done({
          statusCode: 201,
          message: "We have sent your credentials to your mail.",
          data: data,
        });
      } catch (error) {
        console.log(error)
        return reject(CommonErrorHelper.InternalServerError());
      }
    });
  }

  loginUser(email, password) {
    return new Promise(async (done, reject) => {
      try {
        const user = await model.User.findOne({ email });

        if (!user) {
          return reject(UserErrorHelper.InvalidCredentials());
        }
        const result = await bcrypt.compare(password, user.password);
        if (!result) {
          return reject(UserErrorHelper.InvalidCredentials());
        }

        const payload = {
          email: user.email,
          userId: user._id,
          role: user.role,
        };

        const accessToken = await generateToken(payload, 'accessToken');
        const refreshToken = await generateToken(payload, 'refreshToken');

        await model.User.findOneAndUpdate(
          {
            _id: user._id,
          },
          {
            $set: {
              lastLoginAt: new Date(),
            },
          }
        );
        let loggedUser = user.toObject();
        loggedUser.accessToken = accessToken;
        loggedUser.refreshToken = refreshToken;

        if (loggedUser.hasOwnProperty("password")) {
          delete loggedUser.password;
        }

        return done({
          statusCode: 200,
          message: "logged In successfully!",
          data: loggedUser,
        });
      } catch (error) {
        console.log(error);
        return reject(CommonErrorHelper.InternalServerError());
      }
    });
  }


  forgetPassword(email) {
    return new Promise(async (done, reject) => {
      try {
        const user = await model.User.findOne({ email });

        if (!user) {
          return reject(UserErrorHelper.UserNotFoundError());
        }
        const payload = {
          email: user.email,
        };
        const token = await generateToken(payload, 'verification');
        let resetUrl = `${RESET_REDIRECTURL}?code=${token}`;
        const subject = "RESET PASSWORD";
        const body = RESET_TEMPLATE.replace(
          /firstName/g,
          user.firstName
        ).replace(/resetUrl/g, resetUrl);
        await sendEmail(email, subject, body);
        return done({
          statusCode: 200,
          message: "Reset Mail sent successfully!",
          data: null,
        });
      } catch (error) {
        console.log(error)
        return reject(CommonErrorHelper.InternalServerError());
      }
    });
  }

  resetPassword(userData) {
    return new Promise(async (done, reject) => {
      const { password, confirmPassword, email } = userData;
      try {
        if (password != confirmPassword) {
          return reject(UserErrorHelper.PasswordNotMatch());
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await model.User.findOneAndUpdate(
          { email },
          { password: hashedPassword, updatedAt: new Date() }
        );

        return done({
          statusCode: 200,
          message: "Password Reset successfully!",
          data: null,
        });
      } catch (error) {
        return reject(CommonErrorHelper.InternalServerError());
      }
    });
  }

  changePassword(userData) {
    return new Promise(async (done, reject) => {
      const { oldPassword, newPassword, confirmPassword, email } = userData;
      try {
        const user = await model.User.findOne({ email });

        const isPasswordMatch = await bcrypt.compare(
          oldPassword,
          user.password
        );

        if (!isPasswordMatch) {
          return reject(UserErrorHelper.InvalidCredentials());
        }

        if (newPassword !== confirmPassword) {
          return reject(UserErrorHelper.PasswordNotMatch());
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await model.User.findOneAndUpdate(
          { email },
          { password: hashedPassword, updatedAt: new Date() }
        );

        return done({
          statusCode: 200,
          message: "Password changed successfully!",
          data: null,
        });
      } catch (error) {
        console.error(error);
        return reject(CommonErrorHelper.InternalServerError());
      }
    });
  }

  updateProfile(payload, id) {
    return new Promise(async (done, reject) => {
      try {
        const {
          firstName,
          lastName,
          dob,
          phone,
          companyName,
          profileImage,
          location
        } = payload;
  
        const existingUser = await model.User.findById(id);

        if (!existingUser) {
          return reject(UserErrorHelper.ClientNotFound());
        }

        let imageUrl = existingUser?.profileImageUrl;
        if (profileImage) {
          let containerName = 'building-images'
          imageUrl = await uploadFile(profileImage, profileImage?.filename, existingUser?.email, containerName);
        }

        const updateFields = {
          firstName: firstName?.value,
          lastName: lastName?.value,
          location: location?.value,
          phone: phone?.value,
          dob: dob?.value,
          companyName: companyName?.value,
          profileImageUrl: imageUrl,
        };

        Object.keys(updateFields).forEach(
          (key) => updateFields[key] === undefined && delete updateFields[key]
        );

        Object.assign(existingUser, updateFields);
        const updatedClient = await existingUser.save();

        return done({
          statusCode: 200,
          message: "Client updated successfully",
          client: updatedClient,
        });
      } catch (error) {
        console.error(error);
        return reject(CommonErrorHelper.InternalServerError());
      }
    });
  }

}

export default new AuthService();