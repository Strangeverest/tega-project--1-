import mongoose from "mongoose";
import UserModel from "../models/user.js";
import DepartmentModel from "../models/department.js";

const MONGODB_URL =
    process.env.MONGODB_URL ||
    "mongodb+srv://admin:7zGBhSVCzaDj8oKN@cluster0.8ufw0.mongodb.net/clearance_db?retryWrites=true&w=majority&appName=Cluster0";

async function seed() {
    await mongoose.connect(MONGODB_URL);

    // Create or find a department for staff
    let department = await DepartmentModel.findOne();
    if (!department) {
        department = await DepartmentModel.create({
            name: "Test Department",
            abbr: "TD",
        });
    }

    // Create admin user
    await UserModel.findOneAndDelete({ email: "admin@example.com" });
    const admin = await UserModel.create({
        firstname: "Admin",
        lastname: "User",
        email: "admin@example.com",
        password: "admin123",
        type: "admin",
        is_admin: true,
    });

    await UserModel.findOneAndDelete({ email: "staff@example.com" });
    // Create staff user
    const staff = await UserModel.create({
        firstname: "Staff",
        lastname: "User",
        email: "staff@example.com",
        password: "staff123",
        type: "staff",
        _departmentId: department._id.toString(),
    });

    console.log("Seeded admin:", admin);
    console.log("Seeded staff:", staff);
    mongoose.disconnect();
}

seed();
