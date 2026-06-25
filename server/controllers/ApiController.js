class ApiController {
    constructor(model, operation) {
        this.model = model;
        this.operation = operation;
    }

    async execute(req, res) {
        return await this.operation.execute(this.model, req, res);
    }
}

module.exports = ApiController;