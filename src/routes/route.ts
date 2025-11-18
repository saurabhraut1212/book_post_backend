import {Router} from "express";
import bookRouter from "./book.route";

const router=Router();
router.use("/book",bookRouter)

export default router;