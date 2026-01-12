'use server'
import { connectDB } from "@/lib/mongodb"
import User from "@/models/user";

export default async function listUser(limit = 5) {
    try {

        await connectDB();
        // take the user's list 
        const list = await User.find({}).limit(limit);

        return JSON.stringify(list) || JSON.stringify([]);

    } catch (error) {
        console.log({error})
    }
    
}