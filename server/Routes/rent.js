import express from "express";
import { Rent } from  "../controller/rent.js"
import { verifyToken } from "../middleware/outh.js";
import { readFile, writeFile } from 'node:fs/promises';
const rentRouter = express.Router();
 const rentController = new Rent();
 
 rentRouter.get("/rent",rentController.getAll )

 rentRouter.get("/rentalsActive",rentController.getrentalsActive )

 rentRouter.get("/oldRentals",rentController.getrentalsOld )

 rentRouter.get("/rentSum",rentController.getSum )


 rentRouter.get("/rent/:id_rent",rentController.getById )

 rentRouter.get("/rentEmail/:email",rentController.getByEmail )

 rentRouter.post("/rent",rentController.add)

 rentRouter.delete("/rent/:id_rent", rentController.delete);

 rentRouter.put("/rent/:id_rent",verifyToken, rentController.update);




 export { rentRouter }


