const AppError = require("../utils/AppError");
const { hash } = require("bcryptjs"); 
const UserRepository = require("../repositories/UserRepository");

class UserCreateService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute({ name, email, password }) {
        // Validação de campos 
        if (!name || !email || !password) {
            throw new AppError("Preencha todos os campos obrigatórios.");
        }

        // Verificação de email duplicado 
        const checkEmailExists = await this.userRepository.findByEmail(email);

        if (checkEmailExists) {
            throw new AppError("Este e-mail já está cadastrado.");
        }

        // Criptografia da senha 
        const hashedPassword = await hash(password, 8);

        // Criação do Usuário no banco 
        const createdUser = await this.userRepository.create({
            name,
            email,
            password: hashedPassword
        });

        // Retorna apenas dados seguros
        return createdUser;
    }
}

module.exports = UserCreateService;