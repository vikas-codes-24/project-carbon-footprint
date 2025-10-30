import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
  travel: { type: Number, required: true },        // km traveled
  electricity: { type: Number, required: true },   // kWh used
  diet: { type: String, required: true },          // "veg" or "non-veg"
  totalFootprint: { type: Number, required: true },// calculated CO2 kg
  date: { type: Date, default: Date.now }
});

const Activity = mongoose.model("Activity", activitySchema);
export default Activity;
