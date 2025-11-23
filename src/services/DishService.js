const AppError = require("../utils/AppError");
const DishRepository = require("../repositories/DishRepository");

class DishService {
    constructor() {
        this.dishRepository = new DishRepository();
    }

    async create({ name, ingredients, price, description, categoria, user_id }) {
        if (!name || !ingredients || !price || !description) {
            throw new AppError("Preencha todos os campos obrigatórios.");
        }

        return await this.dishRepository.create({ 
            name, ingredients, price, description, categoria, user_id 
        });
    }

    async delete(id) {
        await this.dishRepository.delete(id);
    }

    async update({ id, name, ingredients, price, description, categoria, user_id }) {
        await this.dishRepository.update({ 
            id, name, ingredients, price, description, categoria, user_id 
        });
    }

    async findById(id) {
        const dish = await this.dishRepository.findById(id);
        if (!dish) throw new AppError("Prato não encontrado.", 404);
        return dish;
    }

    async findAll(title, ingrediente) {
        return await this.dishRepository.findAll(title, ingrediente);
    }
}

module.exports = DishService;