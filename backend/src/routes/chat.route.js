import chatController from "../controler/chat.controler.js";

import express from "express";
const router = express.Router();


router.post("/chat", chatController);

export default router;