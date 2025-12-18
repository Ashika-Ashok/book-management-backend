const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  description: String,
  image: String,

  totalQuantity: { type: Number, required: true },
  availableQuantity: { type: Number, required: true },

  borrowHistory: [
    {
      userId: String,
      userName: String,
      issueDate: Date,
      returnDate: Date,
      returned: { type: Boolean, default: false }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Book", bookSchema);
