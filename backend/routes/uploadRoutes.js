
const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const { protectAdmin } = require("../middleware/authMiddleware");

const {
  uploadCandidatePhoto
} = require("../controllers/uploadController");

// Admin-only candidate photo upload
router.post(
  "/candidate-photo",
  protectAdmin,
  upload.single("photo"),
  uploadCandidatePhoto
);

module.exports = router;
