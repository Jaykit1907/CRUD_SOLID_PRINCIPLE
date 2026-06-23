const express = require("express");
const router = express.Router();

const ApiController = require("../controllers/ApiController");
const Apidetail = require("../models/modelWork");
const controller = new ApiController(Apidetail);
router.get("/", controller.home);
router.get("/getapi", controller.getAll);
router.post("/postapi", controller.create);
router.put("/putapi/:id", controller.update);
router.delete("/deleteapi/:id", controller.delete);

module.exports = router;