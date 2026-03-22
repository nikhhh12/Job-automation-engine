import express from "express";
import { matchJobsController, uploadAndMatchController } from "../controllers/job.controller.js";
import { autoApplyController } from "../controllers/automation.controller.js";
import { upload } from "../middleware/upload.middleware.js";

const router = express.Router();

router.post("/match", matchJobsController);
router.post("/upload-and-match", upload.single("file"), uploadAndMatchController);
router.post("/auto-apply", autoApplyController);

export default router;