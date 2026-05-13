const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadResult = async (fileBuffer, filename, mimeType) => {
  try {
    const base64 = fileBuffer.toString("base64");
    const dataURI = `data:${mimeType};base64,${base64}`;

    const result = await cloudinary.uploader.upload(dataURI, {
      public_id: filename,              // keep it clean/short
      resource_type: "auto",
      folder: "instagram-clone",
    })
    .catch((error) => {
           console.log(error);
       });

    return result;
  } catch (err) {
    console.error("Cloudinary upload error:", err);
    throw err;
  }
};

module.exports = uploadResult;