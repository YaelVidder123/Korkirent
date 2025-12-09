import express from "express";
import { Pcopy } from  "../controller/product_copies.js"
import { readFile, writeFile } from 'node:fs/promises';
const   pcopyRouter = express.Router();
 const pcopyController = new Pcopy();

 
 pcopyRouter.get("/pcopy",pcopyController.getAll )

 pcopyRouter.get("/pcopy/:id_Prod", pcopyController.getById )

 pcopyRouter.get("/pcopyCopy/:id_copy", pcopyController.getByIdCopy )

 pcopyRouter.post("/pcopy",pcopyController.add)

 pcopyRouter.delete("/pcopy/:id_copy", pcopyController.delete);

 pcopyRouter.put("/pcopy/:id_copy", pcopyController.update);




 export { pcopyRouter }


