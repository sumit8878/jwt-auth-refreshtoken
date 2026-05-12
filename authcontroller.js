const bcrypt = require("bcryptjs");
const jwt = require("JsonWebToken");
const User = require("./user.js");

const {
    generateAccessToken,
    generateRefreshToken 
} = require("./tokenutils.js");
const user = require("./user.js");
const { access } = require("node:fs");

const register = async(req , res) =>{
    try {
        const{ name, email, password} = req.body;

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if(existingUser){
            return res.status(409).json({
                message:"User already exists"
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword
        });

        res.status(201).json({
            message:"User register successfully",
            user:{
                id: user._id,
                name: user.name,
                email: user.email
            }
        });


    } catch (error) {
        res.status(500).json({
            message:"Server error",
            error: error.message
        });
        
    }
};

const login = async(req,res)=>{
    try {
        const{email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({
                message:"email and password are required"
            });
        }
        const user = await user.findout({
            email:email.toLowerCase()
        });
        if(!user){
            return res.status(401).json({
                message: "invaild credentials"
            });
        }
        const ismatch = await bcrypt.compare(
            password,
            user.password
        );
        if(!ismatch){
            return res.status(401).json({
                message:"Invalid credentials"
            });
        }


        const accessToken = generateAccessToken(user._id);
        const refreshToken = generateRefreshToken(user._id);

        user. refreshToken = refreshToken;
        await user.save();

        res.status(200).json({
            message:"login successful",
            accessToken,
            refreshToken,
            user:{
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({
            message:"Server error",
            error: error.message
        });
    }
};

const refreshToken = async(req , res) =>{
    try {
        const{ refreshToken: incomingRefreshToken} = req.body;

        if(!incomingRefreshToken){
            return res.status(400).json({
                message:"Refresh token is require"
            });
        }

        let decoded;

        try{
            decoded = jwt.verify(
                incomingRefreshToken,
                process.env.REFRESH_TOKEN_SECRET
            );
        } catch (error){
            return res.status(401).json({
                message:"invalid or expired refresh token"
            });
        }
        if(!user){
            return res.status(401).json({
                message:"refresh token not recognized"
            });
        }

        const newAccessToken = generateAccessToken(user._id);

        res.status(200).json({
            accessToken: newAccessToken
        });

    } catch (error) {
        res.status(500).json({
            message:"Server error",
            error: error.message
        });
    }
};

module.exports = {
    register,
    login,
    refreshToken
};