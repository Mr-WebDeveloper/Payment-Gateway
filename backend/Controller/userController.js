import { Key } from "../config.js";
import { User } from "../Model/userModel.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export const userLogin = async (req, res) => {
    try {

        console.log("Req---", req.body);

        const { email = "", password = "" } = req.body;

        if (!email || !password) {
            return res.status(400).json({ status: true, message: "All fields are required" });
        }

        const result = await User.findOne({ email: email }).select("+password");

        console.log("Email---", result);

        if (!result) {
            return res.status(400).json({ status: false, message: "User Not found" })
        }

        const passwordMatch = await bcrypt.compare(password, result.password)

        if (!password) {
            return res.status(400).json({ status: false, message: "Invalid Password" })
        }

        let payload = {
            userId: result._id,
            email: email,
            role: "user"
        }

        const token = jwt.sign(payload, Key.JWT_SECRET, { expiresIn: Key.JWT_EXPIRES_IN })


        return res.status(200).json({ 
            status: true, 
            message: "User Login Successfully", 
            token: token, 
            user: { userId: result._id, userName: result.name, userEmail: result.email, userRole: result.role } 
        });

    } catch (error) {
        console.log("Error on userLogin", error);
        return res.status(500).json({ status: false, message: "Internal server error" });
    }
}

export const userRegister = async (req, res) => {
    try {
        const { email = "", name = "", password = "" } = req.body;
        console.log("Req---", req.body);

        if (!email || !name || !password) {
            return res.status(400).json({ status: true, message: "All fields are required" });
        }

        const result = await User.findOne({ email: email });

        console.log("Result---", result);

        if (result) {
            return res.status(400).json({ status: false, message: "User Already Exist! Try login" });
        }

        const hashPassword = await bcrypt.hash(password, 12);

        const newUser = new User({
            email: email,
            name: name,
            role: "user",
            password: hashPassword
        });

        await newUser.save();

        let payload = {
            userId: newUser._id,
            email: email,
            role: "user"
        }

        const token = jwt.sign(payload, Key.JWT_SECRET, { expiresIn: Key.JWT_EXPIRES_IN })

        return res.status(200).json({ status: true, message: "User Created Successfully", token: token });

    } catch (error) {
        console.log("Error on userRegister: ", error);
    }
}