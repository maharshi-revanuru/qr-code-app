const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema(
  {
    filename: String,
    originalName: String,
    path: String,
    qrCodeUrl: String,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    permissions: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        access: {
          type: String,
          enum: ["view", "download", "modify"],
          default: "view",
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("File", fileSchema);