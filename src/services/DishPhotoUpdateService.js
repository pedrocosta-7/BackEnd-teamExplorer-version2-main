// src/services/DishPhotoUpdateService.js
const AppError = require("../utils/AppError");
const DiskStorage = require("../providers/DiskStorage");

class DishPhotoUpdateService {
    constructor(dishRepository) {
        // Injeção de dependência do Repository
        this.dishRepository = dishRepository;
    }

    async execute({ dish_id, photoFilename }) {
        const diskStorage = new DiskStorage();

        // Busca o prato e verifica se ele existe
        const dish = await this.dishRepository.findById(dish_id);

        if (!dish) {
            throw new AppError("Prato não encontrado.", 404);
        }

        if (dish.photo) {

            const oldPhotoFile = dish.photo.split('/').pop();

            await diskStorage.deleteFile(oldPhotoFile);
        }

        // Salva a nova foto no disco
        const filename = await diskStorage.saveFile(photoFilename);

        await this.dishRepository.updatePhoto({ 
            id: dish_id, 
            photoFilename: filename 
        });

        return filename;
    }
}

module.exports = DishPhotoUpdateService;