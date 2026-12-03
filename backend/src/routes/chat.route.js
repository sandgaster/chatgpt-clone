import chatController from "../controler/chat.controler.js";

import express from "express";
const router = express.Router();


router.post("/chatbot", chatController);

export default router;