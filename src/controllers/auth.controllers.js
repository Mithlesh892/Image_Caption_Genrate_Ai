const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

/* Api kai andar kya hoga or kaise hoga uske kaam mai aayenge */
async function registerControllers(req, res) {
  const { username, password } = req.body;

  const AlreadyUser = await userModel.findOne({
    username,
  });

  if (AlreadyUser) {
    return res.status(400).json({
      message: "User Already Exists..",
    });
  }

  const user = await userModel.create({
    username,
    password: await bcrypt.hash(password, 10),
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_KEY);

  res.cookie("token", token);

  res.status(201).json({
    message: "user create successfully",
    user,
    token,
  });
}

async function loginControllers(req, res) {
  const { username, password } = req.body;

  const user = await userModel.findOne({
    username,
  });

  if (!username) {
    return res.status(400).json({
      message: "User Not Found!",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid Password",
    });
  }

  const token = jwt.sign({ is: user._id }, process.env.JWT_KEY);

  res.cookie("token", token);

  res.status(200).json({
    message: "User loggen in successfully",
    user: {
      username: user.username,
      password: user.password,
    },
  });
}

module.exports = { registerControllers, loginControllers };
