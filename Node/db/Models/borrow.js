const mongoose = require('mongoose');
const borrowSchema = mongoose.Schema({
  book:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Book",
    required:true
  },
  requester:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },
   owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  status:{
    type:String,
    enum:["Pending","Accepted","Rejected", "Returned"],
    default:"Pending"
  },
  issuedDate: {
    type: Date
  },
  dueDate: {
    type: Date
  },
  returnDate: {
    type: Date
  }
 
 
})
const Borrow = mongoose.model("Borrow",borrowSchema)
module.exports = Borrow