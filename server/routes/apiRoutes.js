const express = require("express");
const router = express.Router();

const ApiController = require("../controllers/ApiController");
console.log(ApiController);

const controller = new ApiController();

router.get("/", controller.home);

router.get("/getapi", controller.getAll);

router.post("/postapi", controller.create);

router.put("/putapi/:id", controller.update);

router.delete("/deleteapi/:id", controller.delete);

module.exports = router;