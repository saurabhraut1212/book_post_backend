import app from "./app";
import connectDB from "./db/dbConnect";

const PORT=process.env.PORT || 8000;

connectDB();

app.listen(PORT,()=>{
    console.log(`Server started on port ${PORT}`)
})