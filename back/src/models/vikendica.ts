import mongoose from "mongoose";

const Schema = mongoose.Schema;

let Vikendica = new Schema({
  name: {
    type: String
  },
  place: {
    type: String
  },
  reviews: {
    type: Array
  },
  adultPrice: {
    type: Number
  },
  adultPriceSummer: {
    type: Number
  },
  childPrice: {
    type: Number
  },
  childPriceSummer: {
    type: Number
  },
  services: {
    type: String
  },
  phone: {
    type: String
  },
  gallery: {
    type: Array
  },
  owner: {
    type: String
  }
}, {
  versionKey: false
});

export default mongoose.model("VikendicaModel", Vikendica, "vikendice");
