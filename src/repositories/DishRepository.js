const knex = require("../database/knex/index");
const Dish = require("../entities/Dish");

class DishRepository {
    async create({ name, price, description, user_id, categoria, ingredients }) {
        const [dish_Id] = await knex("dishs").insert({
            name, price, description, user_id, categoria
        });

        const ingredientsToInsert = ingredients.map(name => ({
            dish_Id, name
        }));

        await knex("ingredients").insert(ingredientsToInsert);
        return { id: dish_Id };
    }

    async delete(id) {
        await knex("dishs").where({ id }).delete();
    }

    async update({ id, name, price, description, categoria, user_id, ingredients }) {
        await knex("dishs").where({ id }).update({
            name, price, description, user_id, categoria
        });

        await knex("ingredients").where({ dish_Id: id }).del();

        const ingredientsInsert = ingredients.map(name => ({
            dish_Id: id, name
        }));

        await knex("ingredients").insert(ingredientsInsert);
    }

    async updatePhoto({ id, photoFilename }) {
        await knex("dishs").where({ id }).update({ photo: photoFilename });
    }

    async findById(id) {
        const dishData = await knex("dishs").where({ id }).first();

        if (!dishData) return null;

        const ingredients = await knex("ingredients").where({ dish_Id: id });

        return new Dish({ ...dishData, ingredients });
    }

    async findAll(title, ingrediente) {
        let dishs;

        if (ingrediente) {
            const filterIngrediente = ingrediente.split(",").map(i => i.trim());
            
            dishs = await knex("dishs")
                .select([
                    "dishs.id", "dishs.photo", "dishs.name", 
                    "dishs.description", "dishs.price", "dishs.categoria"
                ])
                .innerJoin("ingredients", "ingredients.dish_Id", "dishs.id")
                .whereIn("ingredients.name", filterIngrediente)
                .groupBy("dishs.id")
                .orderBy("dishs.name");
        } else if (title) {
            dishs = await knex("dishs")
                .whereLike("name", `%${title}%`)
                .orderBy("name");
        } else {
            dishs = await knex("dishs").orderBy("name");
        }

        const allIngredients = await knex("ingredients");

        const result = dishs.map(dish => {
            const dishWithIngredients = allIngredients.filter(ingredient => ingredient.dish_Id === dish.id);

            return new Dish({ ...dish, ingredients: dishWithIngredients });
        });

        return result;
    }
}

module.exports = DishRepository;