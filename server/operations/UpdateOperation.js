class UpdateOperation {

    async execute(model, req, res) {

        try {
            await model.findByIdAndUpdate(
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
                error: err.message
            });
        }
    }
}
module.exports = UpdateOperation;