import mongoose from "mongoose";

const Schema = mongoose.Schema;

let User = new Schema({
  username: {
    type: String
  },
  password: {
    type: String
  },
  firstname: {
    type: String
  },
   lastname: {
    type: String
  },
  gender: {
    type: String
  },
  address: {
    type: String
  },
  phone: {
    type: String
  },
  email: {
    type: String
  },
  card: {
    type: String
  },
  photo: {
    type: String
  },
  type: {
    type: String
  },
  status: {
    type: String
  }
}, {
  versionKey: false
});

export default mongoose.model("UserModel", User, "users");
