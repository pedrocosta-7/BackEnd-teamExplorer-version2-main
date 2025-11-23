const DishRepository = require("../repositories/DishRepository");
const DishPhotoUpdateService = require("../services/DishPhotoUpdateService");

class DishPhotoController {
    async update(request, response) {
        const { id } = request.params; // ID do prato
        // O Multer/Express já garante que 'request.file' existe
        const photoFilename = request.file.filename; 

        if (!request.file) {
             return response.status(400).json({ error: "Nenhum arquivo enviado." });
        }

        // Instancia o Repository e o Service
        const dishRepository = new DishRepository();
        const dishPhotoUpdateService = new DishPhotoUpdateService(dishRepository);

        // Executa a lógica de negócio e armazenamento
        const filename = await dishPhotoUpdateService.execute({ 
            dish_id: id, 
            photoFilename 
        });

        // Retorna a resposta
        return response.json({ photo: filename });
    }
}

module.exports = DishPhotoController;