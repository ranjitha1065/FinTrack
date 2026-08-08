const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");
const auth = require("../middleware/authMiddleware");

// GET /all
router.get("/all", auth, async (req, res) => {
  try {
    const data = await Transaction.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /add
router.post("/add", auth, async (req, res) => {
  try {
    const newTransaction = new Transaction({
      ...req.body,
      userId: req.user.id,
    });
    await newTransaction.save();
    res.send("Transaction Added");
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /delete/:id
router.delete("/delete/:id", auth, async (req, res) => {
  try {
    const transaction = await Transaction.findOne({ _id: req.params.id, userId: req.user.id });
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }
    await transaction.deleteOne();
    res.send("Deleted");
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
