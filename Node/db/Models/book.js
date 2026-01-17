const mongoose = require("mongoose");

const bookSchema =  mongoose.Schema({
  title: {
    type: String,
    required: true
  },
   author: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["Available", "Requested", "Borrowed"],
    default: "Available"
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
});





const Book = mongoose.model("Book", bookSchema);
module.exports = Book
