
const { randomUUID } = require("crypto");
const {
  s3,
  PutObjectCommand
} = require("../config/s3");

const uploadCandidatePhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image"
      });
    }

    const fileExtension = req.file.mimetype.split("/")[1];
    const fileName = `candidates/${randomUUID()}.${fileExtension}`;

    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: fileName,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    });

    await s3.send(command);

    res.status(200).json({
      success: true,
      message: "Candidate photo uploaded successfully",
      fileKey: fileName
    });

  } catch (error) {
    console.error("S3 Upload Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Image upload failed"
    });
  }
};

module.exports = {
  uploadCandidatePhoto
};
