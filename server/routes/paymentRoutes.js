const router = require("express").Router();
const ctrl = require("../controllers/paymentController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, ctrl.createPayment);
router.get("/", auth, ctrl.getPayments);

module.exports = router;