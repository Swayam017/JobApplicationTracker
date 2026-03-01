const express = require("express");
const Application = require("../models/Application");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", auth, async (req, res) => {

  const total = await Application.count({
    where: { UserId: req.userId }
  });

  const applied = await Application.count({
    where: { UserId: req.userId, status: "applied" }
  });

  const interviewed = await Application.count({
    where: { UserId: req.userId, status: "interviewed" }
  });

  const offered = await Application.count({
    where: { UserId: req.userId, status: "offered" }
  });

  const rejected = await Application.count({
    where: { UserId: req.userId, status: "rejected" }
  });

  res.json({
    total,
    applied,
    interviewed,
    offered,
    rejected
  });
});

module.exports = router;