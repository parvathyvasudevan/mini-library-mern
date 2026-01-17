const express = require('express');
const Book= require("../db/Models/book")
const upload = require("../middlewares/upload")
const checkToken= require('../middlewares/index')
const router = express.Router();
router.post("/book/add",checkToken(["USER","ADMIN"]), upload.single("image"), async (req, res) => {
try{
  const {title,author,category,owner}=req.body
 const exist = await Book.findOne({title,author,owner})
 if(exist){
  return res.status(400).json({
        message: "You have already added this book"
      });
       }
       if(!req.file){
        return res.status(400).json({message:"image is required"})
       }
       const imageUrl= `/uploads/${req.file.filename}`;
    
      const dbresponse= await Book.create({ title,
      author,
      category,
      image: imageUrl,
      owner:req.user.id})
      res.status(201).json({message:"Book added successfully",imageUrl:imageUrl})
      }
      catch(e){
       res.status(500).json({error:e.message})
      }
})
router.get("/book/read", checkToken(["USER", "ADMIN"]), async (req, res) => {
    try {
        const { search, category, status } = req.query;
        let query = {};
        
        if (search) {
             query.$or = [
                { title: { $regex: search, $options: "i" } },
                { author: { $regex: search, $options: "i" } }
             ];
        }
        
        if (status) query.status = status;
        if (category) query.category = { $regex: category, $options: "i" };

        const books = await Book.find(query).populate("owner", "name email");
        res.json(books);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.get("/book/my-books", checkToken(["USER", "ADMIN"]), async (req, res) => {
    try {
        const books = await Book.find({ owner: req.user.id }).populate("owner", "name email");
        res.json(books);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.get('/book/:id',async (req,res)=>{
  try{
    const response = await Book.findById(req.params.id).populate("owner", "name ");
    
    if (!response) {
       return res.status(404).json({ message: "Book not found in DB" });
    }
    
    res.status(200).json(response);
  }
  catch (e) {
    res.status(500).json({ error: e.message });
  }
});
router.delete("/book/:id", checkToken(["USER", "ADMIN"]), async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        if (book.owner.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized: You can only delete your own books" });
        }
        await Book.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Book Deleted" });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});
router.patch(
    "/book/:id",
    checkToken(["USER", "ADMIN"]),
    upload.single("image"),
    async (req, res) => {
        try {
            const book = await Book.findById(req.params.id);
            if (!book) return res.status(404).json({ message: "Book not found" });
            
            if (book.owner.toString() !== req.user.id) {
                return res.status(403).json({ message: "Unauthorized" });
            }

            const updateData = { ...req.body };

            if (req.file) {
                updateData.image = `/uploads/${req.file.filename}`;
            }

            const updatedBook = await Book.findByIdAndUpdate(
                req.params.id,
                updateData,
                { new: true }
            );

            res.status(200).json({
                message: "Book Updated",
                updatedBook
            });
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }
);

module.exports = router