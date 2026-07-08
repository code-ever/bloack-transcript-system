const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const authMiddleware = require("../middleware/authMiddleware");

const transcriptController = require("../controllers/transcriptController");

// Get all transcripts
router.get("/", authMiddleware, transcriptController.getAllTranscripts);

// Upload Transcript
router.post(
    "/upload",
    authMiddleware,
    upload.single("transcript"),
    transcriptController.uploadTranscript
);

// Verify Transcript
router.post(
    "/verify",
    upload.single("transcript"),
    transcriptController.verifyTranscript
);

module.exports = router;