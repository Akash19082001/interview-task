const router = require("express").Router();
const ctrl = require("../controllers/messageController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, ctrl.getMessages);

module.exports = router;