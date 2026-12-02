import express from "express";
import {
    createEmployer,
    createEmployerJob,
    getEmployerJobs,
    getPublicJobs,
    getPublicJobById
} from "../controller/employer.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

//register employer
router.post("/register", createEmployer);
router.get("/jobs/public", getPublicJobs);
router.get("/jobs/public/:id", getPublicJobById);
router.post(
    "/jobs",
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("employer"),
    createEmployerJob
);
router.get(
    "/jobs",
    authMiddleware.verifyToken,
    authMiddleware.authorizeRole("employer"),
    getEmployerJobs
);

export default router;