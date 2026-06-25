class DeleteOperation {
    async execute(model, req, res) {
        try {
            await model.findByIdAndDelete(req.params.id);
            res.json({
                msg: "Deleted Successfully",
                deleted1: true
            });
        } catch (err) {
            res.status(500).json({
                error: err.message
            });
        }
    }
}
module.exports = DeleteOperation;