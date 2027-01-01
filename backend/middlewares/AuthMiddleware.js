const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/UserModel");

module.exports.verifyUser = async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Please login first"
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }

    try {
        const user = await UserModel.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user = user;
        next();

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};