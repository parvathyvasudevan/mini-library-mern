const express = require("express");
const checkToken = require("../middlewares");

const Borrow = require("../db/Models/borrow");
const Book = require("../db/Models/book");

const router = express.Router();

router.post(
  "/borrow/request/:bookid",
  checkToken(["USER", "ADMIN"]),
  async (req, res) => {
    try {
      const book = await Book.findById(req.params.bookid);
      if (!book) {
        return res.status(404).json({ message: "Book not found" });
      }

      if (book.owner.toString() === req.user.id) {
        return res.status(400).json({ message: "Cannot borrow your own book" });
      }

      if (book.status !== "Available") {
        return res.status(400).json({ message: "Book not available" });
      }

      const borrow = await Borrow.create({
        book: book._id,
        owner: book.owner,
        requester: req.user.id,
      });

      book.status = "Requested";
      await book.save();

      res.json(borrow);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }
);

router.get(
  "/borrow/request",
  checkToken(["USER", "ADMIN"]),
  async (req, res) => {
    const requests = await Borrow.find({ owner: req.user.id })
      .populate("book", "title")
      .populate("requester", "name");

    res.json(requests);
  }
);

router.get(
  "/borrow/my-requests",
  checkToken(["USER", "ADMIN"]),
  async (req, res) => {
    const requests = await Borrow.find({ requester: req.user.id })
      .populate("book", "title")
      .populate("owner", "name");

    res.json(requests);
  }
);
router.patch("/borrow/accepted/:id", checkToken(["USER", "ADMIN"]), async(req,res)=>{
  const borrow = await Borrow.findById(req.params.id);
  if(borrow.owner.toString()!= req.user.id)
    return res.status(403).json({ message: "Not allowed" });
  
  borrow.status = "Accepted";
  borrow.issuedDate = Date.now();
  // Set due date to 14 days from now
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 14);
  borrow.dueDate = dueDate;

  await borrow.save();
  const book = await Book.findById(borrow.book)
  book.status ="Borrowed";
  await book.save();
   res.json({ message: "Borrow accepted" });

});
router.patch("/borrow/reject/:id",async(req,res)=>{
  const borrow = await Borrow.findById(req.params.id);
  borrow.status ="Rejected";
  await borrow.save();
  const book = await Book.findById(borrow.book);
  book.status ="Available";
  await book.save();
  res.json({message:"Borrow rejected"})

})

router.delete("/borrow/request/:id", checkToken(["USER", "ADMIN"]), async (req, res) => {
  try {
    const borrow = await Borrow.findById(req.params.id);
    if (!borrow) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (borrow.requester.toString() !== req.user.id && borrow.owner.toString() !== req.user.id) {
       return res.status(403).json({ message: "You are not authorized to delete this request" });
    }

    if (borrow.status === "Requested") {
      const book = await Book.findById(borrow.book);
      if (book) {
        book.status = "Available";
        await book.save();
      }
    }
    
    await Borrow.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Request deleted" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.patch("/borrow/return/:id", checkToken(["USER", "ADMIN"]), async (req, res) => {
  try {
    const borrow = await Borrow.findById(req.params.id);
    if (!borrow) {
      return res.status(404).json({ message: "Borrow record not found" });
    }

    if (borrow.requester.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only return your own borrowed books" });
    }

    if (borrow.status !== "Accepted") {
       return res.status(400).json({ message: "Book is not currently borrowed" });
    }

    borrow.status = "Returned";
    borrow.returnDate = Date.now();
    await borrow.save();

    const book = await Book.findById(borrow.book);
    if (book) {
      book.status = "Available";
      await book.save();
    }

    res.json({ message: "Book returned successfully" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
