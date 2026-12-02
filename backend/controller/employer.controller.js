import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { Job } from "../models/job.model.js";

export const createEmployerJob = async (req, res) => {
    try {
        const {
            title,
            location,
            employmentType,
            description,
            requirements,
            experience,
            deadline
        } = req.body;

        if (!title || !location || !employmentType || !description ||
            !requirements || !experience || !deadline) {
            return res.status(400).json({
                success: false,
                message: "All job fields are required"
            });
        }

        const job = await Job.create({
            jobtitle: title.trim(),
            location: location.trim(),
            employmentType,
            description: description.trim(),
            requirements: requirements.trim(),
            experience,
            deadline,
            company: req.user.fullname,
            employer: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Job published successfully",
            job
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to publish the job"
        });
    }
};

export const getEmployerJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ employer: req.user._id }).sort({ createdAt: -1 });
        return res.status(200).json({ success: true, jobs });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to fetch posted jobs"
        });
    }
};

export const getPublicJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        return res.status(200).json({ success: true, jobs });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to fetch jobs"
        });
    }
};

export const getPublicJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ success: false, message: "Job not found" });
        }
        return res.status(200).json({ success: true, job });
    } catch (error) {
        return res.status(404).json({ success: false, message: "Job not found" });
    }
};

export const createEmployer = async(req, res) => {
    try 
    {
        const { fullname, email, phone, location, password } = req.body;

        //form validation
        if(!fullname || !email || !phone || !location || !password)
        {
            return res.status(400).json({
                success: false,
                message: "All Fields are Required!"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        //check if user email already exists.
        const existingUser = await User.findOne({ email: normalizedEmail });

        if(existingUser)
        {
            return res.status(409).json({
                success: false,
                message: "Company with this email already Exists!"
            });
        }

        //check phone number
        const existingPhone = await User.findOne({phone});
        if(existingPhone)
        {
            return res.status(409).json({
                success: false,
                message: "Phone number already taken"
            });
        }

        //check password and hash it or encrypt it
        if(password.length < 8)
        {
            return res.status(400).json({
                success: false,
                message: "Password has to be atleast 8 characters"
            });
        } 

        const hashedPassword = await bcrypt.hash(password, 12);

        //save the user to the database
        const newEmployer = new User({
            fullname,
            email: normalizedEmail,
            phone,
            location,
            password: hashedPassword,
            role: "employer"
        });

        await newEmployer.save(); //saves the new employer permanantly to the database.

        return res.status(201).json({
            success: true,
            message: `Company with name ${fullname} created`
        });

    }
    catch (error) 
    {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong",
        });
    }
}

