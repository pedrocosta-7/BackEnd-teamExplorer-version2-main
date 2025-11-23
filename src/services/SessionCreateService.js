const AppError = require("../utils/AppError");
const { compare } = require("bcryptjs"); 
const { sign } = require("jsonwebtoken"); 
const authConfig = require("../configs/auth");
const UserRepository = require("../repositories/UserRepository"); 

class SessionCreateService {
    constructor() {
        // Instancia o Repository para buscar o usuário
        this.userRepository = new UserRepository();
    }

    async execute({ email, password }) {
        // Buscar o usuário pelo email
        const user = await this.userRepository.findByEmail(email);

        if (!user) {
            throw new AppError("E-mail e/ou senha incorretos.");
        }

        // 2 Comparar a senha
        const passwordMatched = await compare(password, user.password);

        if (!passwordMatched) {
            throw new AppError("E-mail e/ou senha incorretos.");
        }

        // Gerar o Token JWT
        const { secret, expiresIn } = authConfig.jwt;

        const token = sign({}, secret, {
            subject: String(user.id),
            expiresIn
        });

        // Retorna o usuário (sem a senha) e o token
        return { 
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
            }, 
            token 
        };
    }
}

module.exports = SessionCreateService;