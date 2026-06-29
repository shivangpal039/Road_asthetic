const fs = require("fs");
const cloudinary = require("../config/cloudinary");

/*
|--------------------------------------------------------------------------
| Upload Image
|--------------------------------------------------------------------------
*/

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;

    const response = await cloudinary.uploader.upload(localFilePath, {
      folder: "CivicAI",
      resource_type: "image",
    });

    // Delete local temp file
    fs.unlinkSync(localFilePath);

    return response;
  } catch (error) {
    if (localFilePath && fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }

    console.error("Cloudinary Upload Error:", error.message);

    return null;
  }
};

module.exports = {
  uploadOnCloudinary,
};