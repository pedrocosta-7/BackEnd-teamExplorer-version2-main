const knex = require("../database/knex/index");
const Ingredient = require("../entities/Ingredient");

class IngredientRepository {

    async create({ name, dish_id }) {
        const [id] = await knex("ingredients").insert({ name, dish_id });

        // Retorna a nova Entity ou apenas o ID
        return new Ingredient({ id, name, dish_id });
    }

    async findByDishId(dish_id) {
        const ingredientsData = await knex("ingredients").where({ dish_id });

        // Mapeia os dados do banco para Entities
        return ingredientsData.map(data => new Ingredient(data));
    }

    async deleteByDishId(dish_id) {
        await knex("ingredients").where({ dish_id }).delete();
    }
}

module.exports = IngredientRepository;