import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://kiruazoldik221_db_user:ycf2BR5EvU1EEQuO@cluster0.pqjmccv.mongodb.net/RESUME?appName=Cluster0')
    .then(() => console.log('DB connected'))
}