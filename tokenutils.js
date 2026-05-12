const jwt = require("jsonwebtoken");

const generateAccessToken = (userId) =>{
    return jwt.sign(
            {userId},
            process.env.ACCESS_TOKEN_SECRET,
            {
                expireIn:"1m"
            }
    );
};

const generateRefreshToken = (userId)=>{
     return jwt.sign(
            {userId},
            process.env.REFRESH_TOKEN_SECRET,
            {
                expireIn:"7d"
            }
    );
};

module.exports = {
    generateAccessToken,
    generateRefreshToken 
};