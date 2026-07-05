import { Router, type IRouter, type Request, type Response } from "express";
import { bot } from "../lib/telegram.js";

const router: IRouter = Router();

router.post("/webhook/telegram", (req: Request, res: Response) => {
  bot.processUpdate(req.body);
  res.sendStatus(200);
});

export default router;
