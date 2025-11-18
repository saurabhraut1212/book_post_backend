import express,{Router} from "express";
import { addBook, deleteBook, getAllBooks, getBookById, updateBook } from "../controllers/book.controller";

export const bookRouter:Router=express.Router();

bookRouter.post("/create",addBook);
bookRouter.get("/allBooks",getAllBooks);
bookRouter.get("/getBook/:id",getBookById);
bookRouter.delete("/deleteBook/:id",deleteBook);
bookRouter.put("/updateBook/:id",updateBook)



export default bookRouter;