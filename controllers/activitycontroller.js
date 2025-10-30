import Activity from "../models/activitymodel.js";

// GET all activities
export const getActivities = async (req, res) => {
  try {
    const activities = await Activity.find().sort({ date: -1 });
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST new activity
export const addActivity = async (req, res) => {
  const { travel, electricity, diet } = req.body;

  if (travel == null || electricity == null || !diet) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const travelCO2 = Number(travel) * 0.5;
  const elecCO2 = Number(electricity) * 0.8;
  const dietCO2 = diet === "non-veg" ? 10 : 5;
  const totalFootprint = +(travelCO2 + elecCO2 + dietCO2).toFixed(2);

  try {
    const activity = new Activity({ travel, electricity, diet, totalFootprint });
    const saved = await activity.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
