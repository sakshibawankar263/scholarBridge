const express = require("express");

const router = express.Router();

const {
    getAdminProfile,
    updateAdminProfile
} = require("../controllers/adminController");


// GET Admin Profile
router.get("/profile/:user_id", getAdminProfile);


// UPDATE Admin Profile
router.put("/profile/:user_id", updateAdminProfile);


module.exports = router;