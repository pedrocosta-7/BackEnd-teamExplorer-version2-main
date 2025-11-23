const SessionCreateService = require("../services/SessionCreateService");

class SessionsController {
    async create(request, response){
        const {email, password} = request.body;

        // Instancia o Service
        const sessionCreateService = new SessionCreateService();

        // Executa a lógica de autenticação
        const { user, token } = await sessionCreateService.execute({ email, password });

        // Retorna a resposta
        return response.json({ user, token });
    }
}

module.exports = SessionsController;