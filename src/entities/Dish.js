class Dish {
    constructor({ id, name, price, description, categoria, user_id, photo, ingredients = [] }) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.description = description;
        this.categoria = categoria;
        this.user_id = user_id;
        this.photo = photo;
        this.ingredients = ingredients;
    }
}

module.exports = Dish;