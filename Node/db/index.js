const mongoose = require("mongoose");
mongoose.connect('mongodb://127.0.0.1:27017/minilibrary').then(()=>console.log("DB connected")).catch(err => console.log('DB error:', err));
module.exports = mongoose;