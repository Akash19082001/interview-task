const Payment = require("../models/Payment");
const mongoose = require("mongoose");

// 🔹 Create Payment
exports.createPayment = async (req, res) => {
  try {
    const payment = await Payment.create({
      ...req.body,
      userId: req.user.id
    });

    res.json(payment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// 🔹 Get Payments (ONLY LOGGED USER)
exports.getPayments = async (req, res) => {
  try {
    const data = await Payment.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.user.id)
        }
      },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user"
        }
      },
      {
        $sort: { createdAt: -1 }
      }
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};