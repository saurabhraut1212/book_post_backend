import Book from "../models/book.model";
import { Request, Response } from "express";

export const addBook = async (req: Request, res: Response): Promise<void> => {
    console.log(req.body,"sdavdgvd")
  try {
    const { title, author, imageUrl } = req.body;

    if (!title || !author || !imageUrl) {
      throw new Error("All fields are required");
    }

    const book = new Book({
      title,
      author,
      imageUrl,
    });

    const savedBook = await book.save();

    if (!savedBook) {
      throw new Error("Book not created");
    }

    res.status(201).json({ message: "Book created successfully", savedBook });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllBooks = async (req: Request, res: Response) => {
  try {
    const books = await Book.find();

    if (!books) {
      res.status(400).json({ message: "No books find" });
    }

    res.status(200).json({ message: "All books", books });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getBookById=async(req: Request, res: Response)=>{
    try {
        const {id}=req.params;
        const book=await Book.findById(id);

        if(!book){
            res.status(400).json({ message: "Book with that id not found" });
        }

        res.status(200).json({ message: "Book found" ,book});
    } catch (error) {
         console.log(error);
    res.status(500).json({ message: "Internal server error" });
    }
}

export const deleteBook=async(req: Request, res: Response)=>{
    try {
        const {id}=req.params;

        const book=await Book.findByIdAndDelete(id);

        if(!book){
            res.status(400).json({message:"Book not deleted"});
        }
        res.status(200).json({ message: "Book deleted" ,book});
    } catch (error) {
              console.log(error);
    res.status(500).json({ message: "Internal server error" });
    }
}

export const updateBook= async(req: Request, res: Response)=>{
    try{
        const {title,author,imageUrl}=req.body;
        const {id}=req.params;

        const updatedBook=await Book.findByIdAndUpdate(id,{
            title,
            author,
            imageUrl
        },{
            new:true
        });

        if(!updatedBook){
            res.status(400).json({message:"Book not updated"})
        }
         res.status(200).json({ message: "Book updated" ,updatedBook});

    }catch(error){
     console.log(error);
    res.status(500).json({ message: "Internal server error" });
    }
}