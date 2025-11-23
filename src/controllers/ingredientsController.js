const IngredientService = require("../services/IngredientService");

class IngredientsController {
    // Instancia o Service
    constructor() {
        this.ingredientService = new IngredientService();
    }
    
    async create(request, response){
        const { name } = request.body;
        const { dish_id } = request.params;

        //Chama o Service para executar a lógica de criação
        const ingredient = await this.ingredientService.create({ name, dish_id });

        // Retorna a resposta
        return response.json(ingredient);
    }
}

module.exports = IngredientsController;