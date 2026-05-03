import { Router, type IRouter } from "express";
import healthRouter from "./health";
import newsRouter from "./news";
import galleryRouter from "./gallery";
import contactRouter from "./contact";
import profileRouter from "./profile";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/news", newsRouter);
router.use("/gallery", galleryRouter);
router.use("/contact", contactRouter);
router.use("/profile", profileRouter);

export default router;
