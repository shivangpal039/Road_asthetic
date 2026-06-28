const cloudinary = require("../config/cloudinary");

const uploadOnCloudinary = async (filePath) => {
  try {
    const response = await cloudinary.uploader.upload(filePath, {
      folder: "civic-ai",
    });

    return response;
  } catch (error) {
    console.log(error);
    return null;
  }
};

module.exports = {
  uploadOnCloudinary,
};