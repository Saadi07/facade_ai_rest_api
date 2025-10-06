import activateAccountSchema from "./userSchema/activateAccountSchema.js";
import signupSchema from "./userSchema/signupSchema.js";
import loginSchema from "./userSchema/loginSchema.js";
import sendActivationEmailSchema from "./userSchema/sendActivationEmailSchema.js";
import getProfileSchema from "./userSchema/getProfileSchema.js";
import forgetPasswordSchema from "./userSchema/forgetPasswordSchema.js";
import resetPasswordSchema from "./userSchema/resetPasswordSchema.js";
import changePasswordSchema from "./userSchema/changePasswordSchema.js";
import updateProfileSchema from "./userSchema/updateProfileSchema.js";
import fetchTokenSchema from "./userSchema/fetchTokenSchema.js";

const requestSchema = {
    // User Schemas
    signupSchema,
    activateAccountSchema,
    loginSchema,
    getProfileSchema,
    forgetPasswordSchema,
    resetPasswordSchema,
    updateProfileSchema,
    fetchTokenSchema,
    sendActivationEmailSchema,
    changePasswordSchema,
};

export default requestSchema;
