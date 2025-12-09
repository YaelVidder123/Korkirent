import express from "express";
import { ProdType } from "../controller/product_Type.js"
const prodTypeRouter = express.Router();
const prodTypeController = new ProdType();

prodTypeRouter.get("/prodType", prodTypeController.getAll)

prodTypeRouter.get("/prodType/:id_Prod", prodTypeController.getById)

prodTypeRouter.post("/prodType", prodTypeController.add)

prodTypeRouter.delete("/prodType/:id_Prod", prodTypeController.delete);

prodTypeRouter.put("/prodType/:id_Prod", prodTypeController.update);




export { prodTypeRouter }


