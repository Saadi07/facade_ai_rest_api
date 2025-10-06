import dotenv from 'dotenv';
dotenv.config();

import { readFileSync } from "fs";
import path from "path";

const currentModuleDirectory = process.argv[1];
const emailFilePath = path.join(
  currentModuleDirectory,
  "..",
  "templates",
  "Email_Verification.html"
);
const emailHtmlContent = readFileSync(emailFilePath, "utf8");
const resetFilePath = path.join(
  currentModuleDirectory,
  "..",
  "templates",
  "Reset_Password.html"
);
const resetHtmlContent = readFileSync(resetFilePath, "utf8");

export const PORT = process.env.PORT;
export const ACCESS_SECRET_KEY = process.env.ACCESS_SECRET_KEY;
export const REFRESH_SECRET_KEY = process.env.REFRESH_SECRET_KEY;
export const ALGORITHM = 'HS256';
export const ACCESS_TOKEN_EXPIRE_TIME = process.env.ACCESS_TOKEN_EXPIRE_TIME;
export const REFRESH_TOKEN_EXPIRE_TIME = process.env.REFRESH_TOKEN_EXPIRE_TIME;;
export const MONGODB_URI = process.env.MONGODB_URI

export const BLOB_BUILDING_CONTAINER = process.env.BLOB_BUILDING_CONTAINER;
export const BLOB_IMAGE_CONTAINER = process.env.BLOB_IMAGE_CONTAINER;
export const BLOB_STORAGE_CONNECTIONSTRING = process.env.BLOB_STORAGE_CONNECTIONSTRING

export const MAILER_HOST = process.env.MAILER_HOST;
export const MAILER_PORT = process.env.MAILER_PORT;
export const MAILER_USER = process.env.MAILER_USER;
export const MAILER_PASSWORD = process.env.MAILER_PASSWORD;
export const MAILER_DEFAULT_EMAIL = process.env.MAILER_DEFAULT_EMAIL
export const MAILER_DEFAULT_NAME = process.env.MAILER_DEFAULT_NAME

export const VERIFY_EMAIL_REDIRECTURL = process.env.VERIFY_EMAIL_REDIRECTURL;
export const RESET_REDIRECTURL = process.env.RESET_REDIRECTURL;
export const EMAIL_TEMPLATE = emailHtmlContent;
export const RESET_TEMPLATE = resetHtmlContent;
