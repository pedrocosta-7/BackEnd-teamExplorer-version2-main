const DishService = require("../services/DishService");

class DishsController {
    constructor() {
        this.dishService = new DishService();
    }
    
    create = async (request, response) => {
        const { name, ingredients, price, description, categoria } = request.body;
        const user_id = request.user.id;

        const createdDish = await this.dishService.create({
            name, ingredients, price, description, categoria, user_id
        });

        return response.json(createdDish);
    }

    delete = async (request, response) => {
        const { id } = request.params;
        await this.dishService.delete(id);
        return response.json({});
    }

    update = async (request, response) => {
        const { name, ingredients, price, description, categoria } = request.body;
        const user_id = request.user.id;
        const { id } = request.params;

        await this.dishService.update({ 
            id, name, ingredients, price, description, categoria, user_id 
        });

        return response.json({});
    }

    index = async (request, response) => {
        const { title, ingrediente } = request.query;
        const dishs = await this.dishService.findAll(title, ingrediente);
        
        console.log("DADOS DO INDEX:", JSON.stringify(dishs, null, 2));

        return response.json(dishs);
    }

    show = async (request, response) => {
        const { id } = request.params;
        const dish = await this.dishService.findById(id);
        return response.json(dish);
    }
}

module.exports = DishsController;