const express = require("express");
const router = express.Router();

const {submitForm, getMyForms, getAllForms} = require("../controllers/formController");
const {verifyToken} = require("../middleware/authMiddleware");
const {isAdmin} = require("../middleware/adminMiddleware");

/* user submits form */
router.post("/submit", verifyToken, submitForm);

/* user dashboard */
router.get("/my", verifyToken, getMyForms);

/* admin dashboard */
router.get("/all", verifyToken, isAdmin, getAllForms);

module.exports = router;