import ProfileModel from "../../../models/profile";
import mongoose from "mongoose";

export default async function handler(req, res) {
    await mongoose.connect(process.env.MONGODB_URL);
    const { id } = req.query;

    if (req.method === "POST") {
        const { status, feedback } = req.body;
        if (!status || !["approved", "rejected"].includes(status)) {
            return res.status(400).json({ ok: false, msg: "Invalid status" });
        }
        try {
            const profile = await ProfileModel.findById(id);
            if (!profile) {
                return res
                    .status(404)
                    .json({ ok: false, msg: "Student not found" });
            }
            profile.status = status === "approved" ? "in-school" : "pending";
            if (feedback) {
                profile.feedback = feedback;
            }
            await profile.save();
            return res.status(200).json({ ok: true });
        } catch (err) {
            return res.status(500).json({ ok: false, msg: err.message });
        }
    }

    return res.status(405).json({ ok: false, msg: "Method not allowed" });
}
