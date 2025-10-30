import express from "express";
import { getActivities, addActivity } from "../controllers/activitycontroller.js";

const router = express.Router();

router.get("/", getActivities);
router.post("/", addActivity);

export default router;
