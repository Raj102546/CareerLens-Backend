const authQueries = require("./auth.queries");
const { body, validationResult, matchedData } = require("express-validator");

const validator = [
  body("firstName").trim(),
  body("lastName").trim(),
  body("email").trim().isEmail(),
  body("password"),
];

exports.getUser = async (req, res) => {
  res.json({ user: await authQueries.getUser(req.params.id) });
};

exports.signUpPost = [
  validator,
  async (req, res) => {
    try {
      const error = validationResult(req);
      if (!error.isEmpty()) {
        console.log(error.message);
        res.status(401).json({ message: error.message });
      }

      const { firstName, lastName, email, password, countryCode, contact } =
        req.body;
      await authQueries.createUser(
        { firstName, lastName, email, password, countryCode, contact },
      );
      res.json({msg: "Account has been created sucessfully!"});
    } catch (error) {
        console.log(error.message);
        res.status(500).json({message: error.message});
    }
  },
];
