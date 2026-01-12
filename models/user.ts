
import mongoose, { Schema, model, models } from 'mongoose'

const UserSchema = new Schema({
  name: String,
  email: { type : String , required : true, unique : true},
  age : { type : Number },
  profilePic : { type : String },
  createdAt : { type : Date, default : Date.now()}
})

const User = models.User || model('User', UserSchema)

export default User
