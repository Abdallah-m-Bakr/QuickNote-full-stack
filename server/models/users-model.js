import mongoose from 'mongoose';
import validator from 'validator';
const { isEmail, isStrongPassword } = validator;


const UsersSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide a name"],
    maxlength: [100, "Name cannot be more than 100 characters"],
    
  },
  email: {
    type: String,
    required: [true, "Please provide an email"],
    unique: true,
    validate: {
      validator: isEmail,
      message: "Please provide a valid email"
    }
  },
  password: {
    type: String,
    required: [true, "Please provide a password"]
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model('Users', UsersSchema);
