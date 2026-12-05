
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: [3, "Name must contain at least 3 characters"]
    },

    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowercase: true
    },

    phone: {
        type: String,
        required: true,
        trim: true
    },

    age: {
        type: Number,
        required: function () {
            return this.role === "player";
        },
        min: [18, "Age must be at least 18"]
    },

    gender: {
        type: String,
        required: function () {
            return this.role === "player";
        }
    },

    businessName: {
        type: String,
        required: function () {
            return this.role === "owner";
        },
        trim: true
    },

    password: {
        type: String,
        required: true,
        minlength: [8, "Password must contain at least 8 characters"]
    },

    role: {
        type: String,
        enum: ["player", "owner"],
        required: true
    }
});

module.exports = mongoose.model("User", userSchema);
