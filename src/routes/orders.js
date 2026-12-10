import express from "express";
import { createOrder, validateVoucher } from "../controllers/ordersController.js";

const ordersRouter = express.Router();

ordersRouter.post("/", createOrder);
ordersRouter.post("/voucher", validateVoucher);

export default ordersRouter;