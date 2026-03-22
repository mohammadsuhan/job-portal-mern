const express = require("express");
const router = express.Router();

const Job = require("../models/job");
const authMiddleware = require("../middleware/authMiddleware");

//  CREATE JOB (Protected)
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, company, location, salary, description } = req.body;

        const job = new Job({
            title,
            company,
            location,
            salary,
            description,
            createdBy: req.user.id
        });

        await job.save();

        res.json({ message: "Job created successfully", job });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET ALL JOBS
router.get("/", async (req, res) => {
    try {
        const jobs = await Job.find().populate("createdBy", "name email");

        res.json(jobs);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET SINGLE JOB
router.get("/:id", async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        res.json(job);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;