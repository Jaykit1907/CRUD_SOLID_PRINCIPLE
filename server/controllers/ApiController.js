class ApiController {
    constructor(model) {
        this.model = model;
    }
    home(req, res) {
        res.send("Home Page");
    }
    getAll = async (req, res) => {
        const data = await this.model.find();
        res.status(200).json(data);
    }
    create = async (req, res) => {
        try {
            const { name, title, phone, details } = req.body;
            if (!name) {
                return res.status(400).json({
                    msg: "Name is required"
                });
            }
            const data = await this.model.create({
                name,
                title,
                phone,
                details
            });
            console.log(data);
            res.status(201).json({
                msg: "Successfully Created",
                created1: true
            });
        } catch (err) {
            res.status(500).json({
                error: err.message
            });
        }
    }
    update = async (req, res) => {
        try {
            await this.model.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );
            res.json({
                msg: "Updated Successfully",
                updated1: true
            });
        } catch (err) {
            res.status(500).json({
                msg: err.message,
                updated1: false
            });
        }
    }
    delete = async (req, res) => {
        try {
            const deletedData = await this.model.findByIdAndDelete(req.params.id);
            console.log("deleted data:-> " + deletedData);
            if (!deletedData) {
                return res.status(404).json({
                    msg: "Data not found",
                    deleted1: false
                });
            }
            res.json({
                msg: "Deleted Successfully",
                deleted1: true
            });
        } catch (err) {
            res.status(500).json({
                msg: err.message,
                deleted1: false
            });
        }
    }
}
module.exports = ApiController;