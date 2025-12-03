import { Router } from "express";
import { ReportController } from "./controllers/reportsController.js";

const routes = Router();

// Criar denúncia
routes.post("/reports", ReportController.create);

// Listar denúncias
routes.get("/reports", ReportController.list);

export default routes;
