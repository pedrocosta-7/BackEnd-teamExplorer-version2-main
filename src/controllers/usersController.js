const UserRepository = require("../repositories/UserRepository");
const UserCreateService = require("../services/UserCreateService");

class UsersController {
    async create(request, response){
        const {name, email, password} = request.body;

        // Instancia o Repository (Conexão com o DB)
        const userRepository = new UserRepository();

        // Instancia o Service, passando o Repository
        const userCreateService = new UserCreateService(userRepository);

        // Executa a lógica de criação
        const user = await userCreateService.execute({ name, email, password });

        // Retorna a resposta
        return response.status(201).json({ 
            id: user.id, 
            name: user.name, 
            email: user.email 
        });
    }
    
}

module.exports = UsersController;