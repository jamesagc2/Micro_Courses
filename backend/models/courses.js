//Below is the Schema for the Mongo database. All are of string type except for hoursToComplete which is a number

const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  imageUrl: { type: String },
  shortDescription: { type: String },
  fullDescription: { type: String },
  hoursToComplete: { type: Number },
  modules: { type: [String] }
});

module.exports = mongoose.model('Course', courseSchema);

