const { Router } = require("express");
const multer = require("multer");
const uploadConfig = require("../configs/upload");
const DishsController = require("../controllers/dishsController");
const ensureAuthenticated = require("../middlewares/ensureAuthenticated");
const DishsPhotoController = require("../controllers/dishPhotoController");

const dishsRoutes = Router();
const upload = multer(uploadConfig.MULTER);
const dishsController = new DishsController(); 
const dishPhotoController = new DishsPhotoController();

dishsRoutes.use(ensureAuthenticated);

dishsRoutes.post("/", dishsController.create);
dishsRoutes.get("/", dishsController.index);
dishsRoutes.get("/:id", dishsController.show);
dishsRoutes.delete("/:id", dishsController.delete);
dishsRoutes.put("/:id", dishsController.update);
dishsRoutes.patch(
    "/photo/:id",
    upload.single("photo"),
    dishPhotoController.update
);


module.exports = dishsRoutes;