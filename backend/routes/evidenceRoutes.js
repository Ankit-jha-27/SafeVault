const express = require("express");
const router = express.Router();

const {
    uploadEvidence,
    getUserEvidence,
    verifyEvidence,
    getAllEvidences,
  } = require("../controllers/evidenceController");




router.get("/", getAllEvidences);
router.post("/upload", uploadEvidence);
router.get("/my-evidence/:id", getUserEvidence);
router.get("/verify/:hash", verifyEvidence);

module.exports = router;