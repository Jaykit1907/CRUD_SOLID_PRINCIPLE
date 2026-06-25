const express = require("express");
const router = express.Router();

const UserModel = require("../models/modelWork.js");

const ApiController = require("../controllers/ApiController");

const CreateOperation = require("../operations/CreateOperation");
const UpdateOperation = require("../operations/UpdateOperation");
const DeleteOperation = require("../operations/DeleteOperation");
const GetAllOperation = require("../operations/GetAllOperation");

const createController = new ApiController(
    UserModel,
    new CreateOperation()
);

const updateController = new ApiController(
    UserModel,
    new UpdateOperation()
);

const deleteController = new ApiController(
    UserModel,
    new DeleteOperation()
);
const getAllController = new ApiController(
    UserModel,
    new GetAllOperation()
);

router.post("/postapi", (req, res) =>
    createController.execute(req, res)
);

router.put("/putapi/:id", (req, res) =>
    updateController.execute(req, res)
);

router.delete("/deleteapi/:id", (req, res) =>
    deleteController.execute(req, res)
);

router.get("/getapi", (req, res) =>
    getAllController.execute(req, res)
);

module.exports = router;