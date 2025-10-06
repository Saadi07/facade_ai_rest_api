import mongoose from "mongoose";

const deviceTableSchema = new mongoose.Schema({
    name: String,
    macAddress: String,
    image: String,
    buildingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Building',
    },
    status: {
        type: String,
        enum: ["Active","Inactive","Faulty","Maintenance"],
        default: "Inactive"
    }
});

export const Device = mongoose.model('Device', deviceTableSchema);