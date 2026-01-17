const express= require('express');


const Borrow= require("./db/Models/borrow");
const cors = require('cors');
require("./db/index");
const userroutes= require("./routes/userroutes");
const bookroutes= require("./routes/bookroutes");
const  borrowroutes= require("./routes/borrowroutes")
const app = express();
app.use(cors());
app.use(express.json());
app.use(userroutes);
app.use(bookroutes);
app.use(borrowroutes);
app.use("/uploads", express.static("uploads"));
app.listen(5000, () => {
  console.log('app is running');
});