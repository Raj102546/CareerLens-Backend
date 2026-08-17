const authController = require("./auth.controller");
const {Router} = require('express');

const authRouter = Router();

authRouter.get("/:id/user", authController.getUser);
authRouter.post("/sign-up", authController.signUpPost);

module.exports = authRouter;
