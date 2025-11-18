import mongoose ,{Document, Schema} from "mongoose";

interface IBook extends Document {
    title: string,
    author:string,
    imageUrl:string,
    createdAt: Date,
    updatedAt:Date
}

const BookSchema:Schema=new Schema({
    title:{type:String,required:true},
    author:{type:String,required:true},
    imageUrl:{type:String,required:true}
},{
    timestamps:true
})

const Book=mongoose.model<IBook>("Book",BookSchema);
export default Book;
