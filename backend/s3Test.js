
require("dotenv").config();

const {
  s3,
  PutObjectCommand
} = require("./config/s3");

async function testS3() {
  try {
    const fileName = `tests/votesphere-test-${Date.now()}.txt`;

    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: fileName,
      Body: "VoteSphere India S3 connection successful!",
      ContentType: "text/plain"
    });

    await s3.send(command);

    console.log("S3 CONNECTION SUCCESSFUL!");
    console.log("Test file:", fileName);

  } catch (error) {
    console.error("S3 CONNECTION FAILED:", error.message);
  }
}

testS3();
