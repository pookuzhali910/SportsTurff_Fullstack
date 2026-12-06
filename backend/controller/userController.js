
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// REGISTER USER
const registerUser = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            age,
            phone,
            gender,
            businessName,
            role
        } = req.body;

        if (!name || !email || !password || !phone) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (role !== "player" && role !== "owner") {
            return res.status(400).json({
                success: false,
                message: "Invalid role"
            });
        }

        if (role === "player" && (!age || !gender)) {
            return res.status(400).json({
                success: false,
                message: "Age and gender are required"
            });
        }

        if (role === "owner" && !businessName) {
            return res.status(400).json({
                success: false,
                message: "Business name is required"
            });
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const data = new User({
            name,
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            phone,
            age: role === "player" ? age : undefined,
            gender: role === "player" ? gender : undefined,
            businessName: role === "owner" ? businessName : undefined,
            role
        });

        await data.save();

        return res.status(201).json({
            success: true,
            message: "Data stored successfully",
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                role: data.role
            }
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Validation error"
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// LOGIN USER
const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "Email, password and role are required"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        // DEBUG LOGS - CHECK THESE IN BACKEND TERMINAL
        console.log("Email received:", email);
        console.log("Database role:", user?.role);
        console.log("Frontend role:", role);

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "No user found"
            });
        }

        if (user.role !== role) {
            return res.status(403).json({
                success: false,
                message: "Invalid login role"
            });
        }

        const validPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!validPassword) {
            return res.status(400).json({
                success: false,
                message: "Password is wrong"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES
            }
        );

        return res.status(200).json({
            success: true,
            token: token,
            message: "Login success",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                phone: user.phone,
                gender: user.gender,
                businessName: user.businessName,
                role: user.role
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET ALL USERS
const getusers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        return res.status(200).json({
            success: true,
            message: "Data fetched",
            data: users
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    registerUser,
    loginUser,
    getusers
};
