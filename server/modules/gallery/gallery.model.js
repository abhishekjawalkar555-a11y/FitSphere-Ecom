
const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            default: ""
        },
        image: {
            type: String,
            required: true
        },
        category: {
            type: String,
            default: "General"
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Gallery = mongoose.model("Gallery", gallerySchema);

module.exports = Gallery;
