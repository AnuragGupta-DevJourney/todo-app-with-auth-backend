
import jwt from "jsonwebtoken"

const authMiddleware = async (req, res, next) => {

    try {
        const authHeader = req.headers

        if (!authHeader) {
            return res.status(401).json({
                message: "Auth header not found"
            })
        }

        const token = req.headers.authorization.split(" ")[1]

        const decode = await jwt.verify(token, process.env.JWT_SECRET_TOKEN)

        req.user = decode

        next()

    } catch (error) {
        return res.status(401).json({
            message: "unauthorized user"
        })
    }
}

export default authMiddleware