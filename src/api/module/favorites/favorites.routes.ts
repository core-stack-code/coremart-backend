import express from "express";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { validateRequest } from "../../middlewares/validate.middlewate";
import { toggleFavoriteSchema } from "./favorites.schema";
import { getFavoritesListController, toggleFavoriteController } from "./favorites.controller";

const router = express.Router();

router.post(
    '/',
    authMiddleware,
    validateRequest(toggleFavoriteSchema),
    toggleFavoriteController
)

router.get(
    '/',
    authMiddleware,
    getFavoritesListController
)

export default router;