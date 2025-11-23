const knex = require("../database/knex/index");
const User = require("../entities/User");

class UserRepository {

    async create({ name, email, password }) {
        // A senha já deve vir hasheada do Service
        const [id] = await knex("users").insert({ name, email, password });
        
        return new User({ id, name, email });
    }

    async findByEmail(email) {
        const userData = await knex("users").where({ email }).first();

        if (!userData) {
            return null;
        }

        // Retorna a Entity User
        return new User(userData);
    }
    
}

module.exports = UserRepository;