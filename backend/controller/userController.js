
const User = require("../models/user")
const brcypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const registerUser = async(req, res) => {
    try {
        const { name, email, password, age, phone, gender,role } = req.body
                  console.log("Received role:", role);
        

        if (!name || !email || !password || !age || !phone || !gender) {
            return res.status(400).json({
                success: false,
                message: "all fields are required"
            })
        }

        if (role !== "player" && role !== "owner") {
            return res.status(400).json({
                success: false,
                message: "Invalid role"
            })
        }

        const existinguser = await User.findOne({ email })
        console.log(existinguser)

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "user already exists",
                data: email
            })
        }

        const hasedpassword = await brcypt.hash(password, 10)

        const data = new User({
            name,
            email,
            password: hasedpassword,
            age,
            phone,
            gender,
            role
        })

        await data.save()

        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: {
                name: data.name,
                email: data.email,
                role: data.role
            }
        })

    } catch(error) {
        if (error.name === "ValidationError") {
            return res.status(409).json({
                success: false,
                message: "Validation error"
            })
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email exists already"
            })
        }

        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


const loginUser = async(req, res) => {
    try {
        const { email, password , role } = req.body

        

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "no user id found"
            })
        }

        if (user.role !== role) {
            return res.status(403).json({
                success: false,
                message: "Invalid login role"
            })
        }

        const validpassword = await brcypt.compare(password, user.password)

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "password is wrong"
            })
        }

        const token = jwt.sign({
            id: user._id,
            role: user.role
        }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES
        })

        console.log(token)

        res.status(200).json({
            success: true,
            token: token,
            message: "login success",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                phone: user.phone,
                gender: user.gender,
                role: user.role
            }
        })

    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


const getusers = async(req, res) => {
    try {
        const users = await User.find().select("-password")

        res.status(200).json({
            success: true,
            message: "data fetched",
            data: users
        })

    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


module.exports = { registerUser, loginUser, getusers }
