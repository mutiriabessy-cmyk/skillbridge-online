
import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
    jobtitle: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    requirements: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    employmentType: { type: String, required: true, trim: true },
    experience: { type: String, required: true, trim: true },
    deadline: { type: Date, required: true },
    employer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });


export const Job = mongoose.model("Job", jobSchema);