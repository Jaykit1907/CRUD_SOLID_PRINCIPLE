class GetAllOperation {
    async execute(model, req, res) {
        try {
            const data = await model.find();
            res.json(data);
        } catch (err) {
            res.status(500).json({
                error: err.message
            });
        }
    }
}
module.exports = GetAllOperation;