import express from "express";
import Project from "../models/Project.js";

const router = express.Router();

// Save new project
router.post("/save", async (req, res) => {
  try {
    const { name, files } = req.body;
    const project = new Project({ name, files });
    await project.save();
    res.json({ message: "Project saved", id: project._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error saving project" });
  }
});

// Load existing project
router.get("/load/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error loading project" });
  }
});

export default router;
