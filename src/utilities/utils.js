import { BlobServiceClient } from "@azure/storage-blob";
import {
  BLOB_STORAGE_CONNECTIONSTRING,
  MAILER_HOST,
  MAILER_PASSWORD,
  MAILER_USER,
  MAILER_PORT,
  MAILER_DEFAULT_EMAIL,
  MAILER_DEFAULT_NAME,
  ACCESS_SECRET_KEY,
  ACCESS_TOKEN_EXPIRE_TIME,
  REFRESH_TOKEN_EXPIRE_TIME,
  REFRESH_SECRET_KEY
} from "../config/vars.js";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";

const blobServiceClient = BlobServiceClient.fromConnectionString(
  BLOB_STORAGE_CONNECTIONSTRING
);

const transporter = nodemailer.createTransport({
  host: MAILER_HOST,
  port: MAILER_PORT,
  secure: false,
  auth: {
    user: MAILER_USER,
    pass: MAILER_PASSWORD,
  },
});

export async function uploadFile(
  fileData,
  fileName,
  instanceName,
  containerName
) {
  try {
    const timestampInSeconds = Math.floor(new Date().getTime() / 1000);
    const blobName = `${instanceName}_${timestampInSeconds}_${fileName}`;

    const containerClient = blobServiceClient.getContainerClient(containerName);
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    await blockBlobClient.upload(fileData._buf, fileData._buf.length);

    return blockBlobClient.url;
  } catch (error) {
    console.error("Error uploading blob:", error.message);
    throw error;
  }
}

export async function deleteFileFromBlob(imageUrl, containerName) {
  try {
    const blobName = decodeURIComponent(imageUrl.split("/").pop());
    const containerClient = blobServiceClient.getContainerClient(containerName);
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    await blockBlobClient.delete();

    console.log(`Deleted blob: ${blobName}`);
  } catch (error) {
    console.error("Error deleting blob:", error.message);
    throw error;
  }
}

export async function sendEmail(recepientEmail, subject, body) {
  try {
    const mailOptions = {
      from: `"${MAILER_DEFAULT_NAME}" <${MAILER_DEFAULT_EMAIL}>`,
      to: recepientEmail,
      subject: subject,
      text: "Greetings from Facade AI",
      html: body,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log(result);
    return result;
  } catch (error) {
    console.error("Error Sending mail:", error.message);
    throw error;
  }
}

export async function generateToken(payload, tokenType) {
  try {
    let secretKey, expiresIn;

    switch (tokenType) {
      case "verification":
        secretKey = ACCESS_SECRET_KEY;
        expiresIn = ACCESS_TOKEN_EXPIRE_TIME;
        break;
      case "accessToken":
        secretKey = ACCESS_SECRET_KEY;
        expiresIn = ACCESS_TOKEN_EXPIRE_TIME;
        break;
      case "refreshToken":
        secretKey = REFRESH_SECRET_KEY;
        expiresIn = REFRESH_TOKEN_EXPIRE_TIME;
        break;
      default:
        throw new Error("Invalid token type");
    }

    const token = jwt.sign(payload, secretKey, { expiresIn });
    return Promise.resolve(token);
  } catch (error) {
    console.error(error.message);
    return Promise.reject(error);
  }
}
