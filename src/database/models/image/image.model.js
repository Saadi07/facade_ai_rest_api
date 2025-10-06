import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema({
  image: String,
  macAddress: String,
  sensorData: {},
  predictions: [],
  rawImageUrl: String,
  predictedImageUrl: String,
  thumbnailUrl: { type: String, default: '' },
  status: { type: String, default: 'NR' },
  createdAt: { type: Date, default: Date.now },
});

export const Image = mongoose.model('Image', imageSchema);