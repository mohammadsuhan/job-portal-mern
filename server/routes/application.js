const express = require("express");
const router = express.Router();

const Application = require("../models/Application");
const authMiddleware = require("../middleware/authMiddleware");

// 🔥 APPLY JOB
router.post("/apply", authMiddleware, async (req, res) => {
    try {
        const { jobId } = req.body;

        const existing = await Application.findOne({
            userId: req.user.id,
            jobId
        });

        if (existing) {
            return res.status(400).json({ message: "Already applied" });
        }

        const application = new Application({
            userId: req.user.id,
            jobId
        });

        await application.save();

        res.json({ message: "Applied successfully", application });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
    
});

// 🔥 GET USER APPLICATIONS
router.get("/", authMiddleware, async (req, res) => {
    try {
        const applications = await Application.find({
            userId: req.user.id
        }).populate("jobId");

        res.json(applications);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});




module.exports = router;