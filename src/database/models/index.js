import { Building } from "./building/building.model.js";
import { Device } from "./device/device.model.js";
import {User } from "./user/user.model.js";
import { Role } from "./user/user.role.model.js";
import { Image } from "./image/image.model.js";

const modelSources = {
    User,
    Role,
    Building,
    Device,
    Image
}

export default modelSources;