const express = require("express");

const router = express.Router();

const {
    getAdminProfile,
    updateAdminProfile,
    getUsers,
    updateUser,
    updateUserStatus,
    inviteUser
} = require("../controllers/adminController");

// GET Admin Profile
router.get("/profile/:user_id", getAdminProfile);


// UPDATE Admin Profile
router.put("/profile/:user_id", updateAdminProfile);

router.get("/users", getUsers);

router.put("/users/:user_id", updateUser);

router.put("/users/:user_id/status", updateUserStatus);

router.post("/users/invite", inviteUser);

module.exports = router;