import mongoose from "mongoose";
const Schema = mongoose.Schema;

const UserSchema = new Schema({
    name:{
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowercase: true
    },
    password:{
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    tel:{
        type: String,
        trim: true,
        required: true
    },
    role:{
        type: String,
        enum: ['client', 'employee', 'admin'],
        default: 'client'
    },
    location: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "location",
        default: null
    }
});

const User = mongoose.model('user', UserSchema);

export default User;