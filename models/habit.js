import mongoose from "mongoose";

const habitSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  history: [
    {
      date: String, 
      completed: Boolean,
    }
  ]
});

export default mongoose.model("Habit", habitSchema);
