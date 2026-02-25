const Evidence = require("../models/Evidence");



// Get All Evidences (Admin / Testing)
const getAllEvidences = async (req, res) => {
    try {
      const evidences = await Evidence.find();
  
      res.status(200).json(evidences);
    } catch (error) {
      res.status(500).json({
        message: "Error fetching all evidences",
        error: error.message,
      });
    }
  };


// Upload Evidence
const uploadEvidence = async (req, res) => {
  try {
    const { user, fileName, fileHash, blockchainTxHash } = req.body;

    const evidence = await Evidence.create({
      user,
      fileName,
      fileHash,
      blockchainTxHash,
    });

    res.status(201).json({
      message: "Evidence uploaded successfully",
      evidence,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error uploading evidence",
      error: error.message,
    });
  }
};

// Get Evidence for a User
const getUserEvidence = async (req, res) => {
    try {
      const evidenceId = req.params.id;
  
      const evidence = await Evidence.findById(evidenceId);
  
      if (!evidence) {
        return res.status(404).json({ message: "Evidence not found" });
      }
  
      res.status(200).json({
        message: "Evidence fetched successfully",
        evidence,
      });
    } catch (error) {
      res.status(500).json({
        message: "Error fetching evidence",
        error: error.message,
      });
    }
  };


// Verify Evidence
const verifyEvidence = async (req, res) => {
  try {
    const { hash } = req.params;

    const evidence = await Evidence.findOne({ fileHash: hash });

    if (!evidence) {
      return res.status(404).json({
        message: "Evidence not found",
      });
    }

    res.status(200).json({
      message: "Evidence verified ✅",
      evidence,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error verifying evidence",
      error: error.message,
    });
  }
};


module.exports = {
    getAllEvidences,
    uploadEvidence,
    getUserEvidence,
    verifyEvidence,
  };