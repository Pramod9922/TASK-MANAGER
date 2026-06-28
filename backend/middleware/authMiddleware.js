const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {

    try {

        const token = req.header("Authorization");

        if (!token) {

            return res.status(401).json({
                message: "No Token Found"
            });

        }

        const decoded = jwt.verify(
            token,
            "mysecretkey"
        );

        req.user = decoded;

        next();

    }

    catch (error) {

        return res.status(401).json({
            message: "Invalid Token"
        });

    }

};

module.exports = authMiddleware;