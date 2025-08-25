import express from "express"
import User from "../model/user.model.js"
import jwt from "jsonwebtoken"

const userRouter = express.Router()


userRouter.post("/signup", async (req, res) => {
    try {

        const { fullname, email, password } = req.body

        const userExist = await User.findOne({ email: email })

        if (userExist) {
            return res.status(409).json({
                message: "Contained Email User Already Exist"
            })
        }

        const user = new User({ fullname, email, password })

        const userDet = await user.save()

        return res.status(201).json({
            message: "Sign Up Successfully",
            response: userDet
        })

    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error While Signing",
            error: error
        })
    }
})

userRouter.post("/login", async (req, res) => {
    try {

        
        const { email, password } = req.body

        console.log(req.body)

        const user = await User.findOne({ email: email })

        if (!user) {
            return res.status(404).json({
                message: "Contained Email User Not Exist"
            })
        }

        console.log("user det", user)

        if ((user.email === email) && (user.password === password)) {
            const userPayload = {
                id: user._id
            }

            console.log(userPayload)

            const token = await jwt.sign(userPayload, process.env.JWT_SECRET_TOKEN, { expiresIn: "1d" })
            return res.status(200).json({
                message: "Login Succesfully",
                token
            })
        } else {
            return res.status(409).json({
                message: "Invalid password"
            })
        }

    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error while logging",
            error: error
        })
    }
})


export default userRouter