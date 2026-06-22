const Apidetail = require("../models/modelWork");

class ApiController {

    home = (req, res) => {
        res.send("Home Page");
    }

    getAll = async (req, res) => {

        const data = await Apidetail.find();

        res.status(200).json(data);
    }

    create = async (req, res) => {
        try {
            console.log("Body:", req.body);

            const { name, title, phone, details } = req.body;

            if (!name) {
                return res.status(400).json({
                    message: "Name is required"
                });
            }

            const data = await Apidetail.create({
                name,
                title,
                phone,
                details
            });

            console.log("Saved:", data);

            res.status(201).json({
                msg: "Successfully Created",
                created1: true
            });

        } catch (err) {
            console.log("ERROR:", err);

            res.status(500).json({
                error: err.message
            });
        }
    }
    update = async (req, res) => {
        try {
            console.log("ID:", req.params.id);
            console.log("Body:", req.body);

            const result = await Apidetail.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

            console.log(result);

            res.json({
                msg: "Updated Successfully",
                updated1: true
            });

        } catch (err) {
            console.log(err);

            res.status(500).json({
                msg: err.message,
                updated1: false
            });
        }
    }
    delete = async (req, res) => {
        try {
            console.log("Deleting ID:", req.params.id);

            const deletedData = await Apidetail.findByIdAndDelete(req.params.id);

            if (!deletedData) {
                return res.status(404).json({
                    msg: "Data not found",
                    deleted1: false
                });
            }

            res.status(200).json({
                msg: "Deleted Successfully",
                deleted1: true
            });

        } catch (err) {
            console.log("Delete Error:", err);

            res.status(500).json({
                msg: err.message,
                deleted1: false
            });
        }
    }
}

module.exports = ApiController;