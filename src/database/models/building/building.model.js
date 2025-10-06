import mongoose from 'mongoose';

const buildingsTableSchema = new mongoose.Schema({
    name: String,
    image: String,
    created_at: Date,
    location: [{type: String}], 
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    // devices: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Device' }],
});

export const Building = mongoose.model('Building', buildingsTableSchema);
