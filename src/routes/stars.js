import express from "express";
import {
    getStars,
    getTopStars,
    getStarsByConstellation,
} from "../controllers/starsController.js";

const starsRouter = express.Router();

starsRouter.get("/", getStars);
starsRouter.get("/topstars", getTopStars);
starsRouter.get("/constellation", getStarsByConstellation);

export default starsRouter;