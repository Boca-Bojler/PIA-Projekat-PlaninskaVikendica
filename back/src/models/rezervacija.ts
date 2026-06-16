import mongoose from "mongoose";

const Schema = mongoose.Schema;

let Rezervacija = new Schema({
  name: {
    type: String
  },
  reserveDate: {
    type: Date
  },
  start: {
    type: Date
  },
  end: {
    type: Date
  },
  guest: {
    type: String
  },
  adultCnt: {
    type: Number
  },
  childCnt: {
    type: Number
  },
  disclaimer: {
    type: String
  },
  price: {
    type: Number
  },
  status: {
    type: String
  },
  reason: {
    type: String
  },
  owner: {
    type: String
  }

}, {
  versionKey: false
});

export default mongoose.model("RezervacijaModel", Rezervacija, "rezervacije");
