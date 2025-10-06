import {
  UserErrors,
  CommonErrors,
  BuildingErrors,
  DeviceErrors,
  ImageErrors
} from "../constants/errorConstants.js";
export class UserErrorHelper {
  static UserNotFoundError() {
    return UserErrors.UserNotFound;
  }

  static InvalidCredentials() {
    return UserErrors.InvalidCredentials;
  }

  static AccountNotActive() {
    return UserErrors.AccountNotActive;
  }

  static EmailAlreadyExists() {
    return UserErrors.EmailAlreadyExists;
  }

  static PasswordNotMatch() {
    return UserErrors.PasswordNotMatch;
  }

  static ClientNotFound(){
    return UserErrors.ClientNotFound;
  }
}
export class CommonErrorHelper {
  static InternalServerError() {
    return CommonErrors.InternalServerError;
  }
  static InvalidToken() {
    return CommonErrors.InvalidToken;
  }
  static MissingToken() {
    return CommonErrors.MissingToken;
  }
}
export class BuildingErrorHelper {
  static BuildingNameAlreadyExist() {
    return BuildingErrors.BuildingNameAlreadyExist;
  }
  static BuildingNotFound() {
    return BuildingErrors.BuildingNotFound;
  }
  static DeviceNotFound() {
    return BuildingErrors.DeviceNotFound
  }
}
export class DeviceErrorHelper {
  static DeviceNameAlreadyExist() {
    return DeviceErrors.DeviceNameAlreadyExist;
  }
  static DeviceNotFound() {
    return DeviceErrors.DeviceNotFound;
  }
  static DeviceMacAlreadyExist() {
    return DeviceErrors.DeviceMacAlreadyExist
  }
}
export class ImageErrorHelper {
  static ImageNotFound() {
    return ImageErrors.ImageNotFound;
  }
}