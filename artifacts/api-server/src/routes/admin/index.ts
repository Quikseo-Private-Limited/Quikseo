import { Router, type IRouter } from "express";
import authRouter from "./auth.js";
import dashboardRouter from "./dashboard.js";
import projectsRouter from "./projects.js";
import propertiesRouter from "./properties.js";
import inquiriesRouter from "./inquiries.js";
import quotesRouter from "./quotes.js";
import blogsRouter from "./blogs.js";
import servicesRouter from "./services.js";
import testimonialsRouter from "./testimonials.js";
import galleryRouter from "./gallery.js";

const router: IRouter = Router();

router.use(authRouter);
router.use(dashboardRouter);
router.use(projectsRouter);
router.use(propertiesRouter);
router.use(inquiriesRouter);
router.use(quotesRouter);
router.use(blogsRouter);
router.use(servicesRouter);
router.use(testimonialsRouter);
router.use(galleryRouter);

export default router;
