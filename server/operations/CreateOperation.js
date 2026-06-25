class CreateOperation {
    async execute(model, req, res) {
        try {
            const { name, title, phone, details } = req.body;
            if (!name) {
                return res.status(400).json({
                    msg: "Name Required"
                });
            }
            await model.create({
                name,
                title,
                phone,
                details
            });
            res.status(201).json({
                msg: "Created Successfully",
                created1: true
            });
        } catch (err) {
            res.status(500).json({
                error: err.message
            });
        }
    }

}
module.exports = CreateOperation;