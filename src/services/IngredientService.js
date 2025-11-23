const AppError = require("../utils/AppError");
const IngredientRepository = require("../repositories/IngredientRepository");

class IngredientService {
    constructor() {
        // Instancia o Repository
        this.ingredientRepository = new IngredientRepository();
    }

    async create({ name, dish_id }) {
        // Lógica de Validação (Regra de Negócio)
        if (!name || !dish_id) {
            throw new AppError("Nome do ingrediente e ID do prato são obrigatórios.");
        }

        // Chama o Repository para persistir
        const ingredient = await this.ingredientRepository.create({ name, dish_id });

        return ingredient;
    }

}

module.exports = IngredientService;