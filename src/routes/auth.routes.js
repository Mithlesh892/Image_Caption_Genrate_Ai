const express = require("express");

const {
  registerControllers,
  loginControllers,
} = require("../controllers/auth.controllers");
const router = express.Router();

/*
api kon kon se hai bas yahi pata chalta hai


POST/register
POST/login
*/
router.post("/register", registerControllers);
router.post("/login", loginControllers);

module.exports = router;
