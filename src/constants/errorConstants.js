export const CommonErrors = {
  InternalServerError: {
    statusCode: 500,
    code: "InternalServerError",
    message: "Internal Server Error",
  },
  InvalidToken: {
    statusCode: 401,
    code: "InvalidToken",
    message: "Unauthorized: Invalid Token",
  },
  MissingToken: {
    statusCode: 401,
    code: "MissingToken",
    message: "Unauthorized: Missing Token",
  },
};

export const UserErrors = {
  InvalidCredentials: {
    statusCode: 401,
    code: "InvalidCredentials",
    message: "Invalid credentials",
  },
  AccountNotActive: {
    statusCode: 401,
    code: "AccountNotActivated",
    message: "Account not activated! Please activate your account first",
  },
  UserNotFound: {
    statusCode: 400,
    code: "UserNotFound",
    message: "User not found",
  },
  EmailAlreadyExists: {
    statusCode: 400,
    code: "EmailAlreadyExists",
    message: "Email already exists",
  },
  PasswordNotMatch: {
    statusCode: 400,
    code: "PasswordNotMatch",
    message: "Passwords do not match!",
  },
  AccountAlreadyActivated: {
    statusCode: 400,
    code: "AccountAlreadyActivated",
    message: "Account already activated.",
  },
  ClientNotFound: {
    statusCode: 404,
    code: "ClientNotFound",
    message: "Client not Found.",
  },
};


export const BuildingErrors = {
  BuildingNotFound: {
    statusCode: 404,
    code: "BuildingNotFound",
    message: "Building not found",
  },
  BuildingNameAlreadyExist: {
    statusCode: 409,
    code: "BuildingNameAlreadyExist",
    message: "Building name already exist.",
  }
};


export const DeviceErrors = {
  DeviceNotFound: {
    statusCode: 404,
    code: "DeviceNotFound",
    message: "Device not found",
  },
  DeviceNameAlreadyExist: {
    statusCode: 409,
    code: "DeviceNameAlreadyExist",
    message: "Device name already exist.",
  },
  DeviceMacAlreadyExist: {
    statusCode: 409,
    code: "DeviceMacAlreadyExist",
    message: "Device mac already exist.",
  },
};


export const ImageErrors = {
  ImageNotFound: {
    statusCode: 404,
    code: "ImageNotFound",
    message: "Image not found",
  }
};