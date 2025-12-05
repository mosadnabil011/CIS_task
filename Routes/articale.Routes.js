import express from "express";
const router = express.Router();
import { createArticles, getallArticles, getarticaleById, updateArticles, deleteArticles } from "../controller/Articles.controller.js";
router.post("/articles", createArticles);
router.get("/articles", getallArticles);
router.get("/articles/:id", getarticaleById);
router.patch("/articles/:id", updateArticles);
router.delete("/articles/:id", deleteArticles);
export default router;
