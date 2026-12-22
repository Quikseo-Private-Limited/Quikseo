import { Router, type IRouter } from "express";
import healthRouter from "./health";
import inquiriesRouter from "./inquiries";
import quotesRouter from "./quotes";
import projectsRouter from "./projects";
import propertiesRouter from "./properties";
import servicesRouter from "./services";
import blogsRouter from "./blogs";
import testimonialsRouter from "./testimonials";
import statsRouter from "./stats";
import adminRouter from "./admin/index";

const router: IRouter = Router();

router.use(healthRouter);
router.use(inquiriesRouter);
router.use(quotesRouter);
router.use(projectsRouter);
router.use(propertiesRouter);
router.use(servicesRouter);
router.use(blogsRouter);
router.use(testimonialsRouter);
router.use(statsRouter);
router.use(adminRouter);

export default router;
