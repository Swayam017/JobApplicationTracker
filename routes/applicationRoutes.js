const express = require("express");
const Application = require("../models/Application");
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

// CREATE APPLICATION
router.post("/", auth, upload.single("resume"), async (req, res) => {
  try {
    const { jobTitle, companyName, status, applicationDate, notes } = req.body;

    const application = await Application.create({
      jobTitle,
      companyName,
      status,
      applicationDate,
      notes,
      resume: req.file ? req.file.filename : null,
      UserId: req.userId
    });

    res.json(application);
  } catch (err) {
  console.error("CREATE ERROR:", err);
  res.status(500).json({ message: "Error creating application" });
}
});

// GET ALL APPLICATIONS
router.get("/", auth, async (req, res) => {

  const { search, status, startDate, endDate } = req.query;

  let whereClause = { UserId: req.userId };

  // Search by company
  if (search) {
    whereClause.companyName = {
      [require("sequelize").Op.like]: `%${search}%`
    };
  }

  // Filter by status
  if (status) {
    whereClause.status = status;
  }

  // Filter by date range
  if (startDate && endDate) {
    whereClause.applicationDate = {
      [require("sequelize").Op.between]: [startDate, endDate]
    };
  }

  const apps = await Application.findAll({ where: whereClause });

  res.json(apps);
});
// DELETE APPLICATION
router.delete("/:id", auth, async (req, res) => {
  await Application.destroy({
    where: { id: req.params.id, UserId: req.userId }
  });

  res.json({ message: "Deleted successfully" });
});

router.put("/:id", auth, upload.single("resume"), async (req, res) => {
  try {
    const app = await Application.findOne({
      where: { id: req.params.id, UserId: req.userId }
    });

    if (!app) {
      return res.status(404).json({ message: "Application not found" });
    }

    // Only update if values exist
    app.jobTitle = req.body.jobTitle || app.jobTitle;
    app.companyName = req.body.companyName || app.companyName;
    app.status = req.body.status || app.status;
    app.applicationDate = req.body.applicationDate || app.applicationDate;
    app.notes = req.body.notes || app.notes;

    if (req.file) {
      app.resume = req.file.filename;
    }

    await app.save();

    res.json({ message: "Updated successfully" });

  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ message: "Update error" });
  }
});
module.exports = router;