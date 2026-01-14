import mongoose from "mongoose";
import UserModel from "../../../models/user";

export default async function handler(req, res) {
    await mongoose.connect(process.env.MONGODB_URL);

    if (req.method === "POST") {
        const { firstname, lastname, email, password, type, _departmentId } =
            req.body;
        if (!firstname || !lastname || !email || !password) {
            return res
                .status(400)
                .json({ ok: false, msg: "All fields are required" });
        }
        if (type === "staff" && !_departmentId) {
            return res
                .status(400)
                .json({ ok: false, msg: "Department is required for staff" });
        }
        try {
            const exists = await UserModel.findOne({ email });
            if (exists) {
                return res
                    .status(400)
                    .json({ ok: false, msg: "Email already exists" });
            }
            await UserModel.create({
                firstname,
                lastname,
                email,
                password,
                type: type || "staff",
                _departmentId: type === "staff" ? _departmentId : undefined,
            });
            return res.status(200).json({ ok: true });
        } catch (err) {
            return res.status(500).json({ ok: false, msg: err.message });
        }
    }

    if (req.method === "DELETE") {
        const { id } = req.query;
        if (!id) {
            return res.status(400).json({ ok: false, msg: "User id required" });
        }
        try {
            await UserModel.findByIdAndDelete(id);
            return res.status(200).json({ ok: true });
        } catch (err) {
            return res.status(500).json({ ok: false, msg: err.message });
        }
    }

    return res.status(405).json({ ok: false, msg: "Method not allowed" });
}
