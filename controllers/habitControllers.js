import Habit from "../models/habit.js";

// add habit
export const addHabit = async (req, res) => {
  try {
    const habit = await Habit.create({
      name: req.body.name,
      history: []
    });
    res.json(habit);
  } catch (err) {
    res.status(500).json(err);
  }
};

// get habits
export const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find();
    res.json(habits);
  } catch (err) {
    res.status(500).json(err);
  }
};

// toggle habit for today
export const toggleHabit = async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);
    const today = new Date().toISOString().split("T")[0];

    const entry = habit.history.find(h => h.date === today);

    if (entry) {
      entry.completed = !entry.completed;
    } else {
      habit.history.push({ date: today, completed: true });
    }

    await habit.save();
    res.json(habit);
  } catch (err) {
    res.status(500).json(err);
  }
};

// delete habit
export const deleteHabit = async (req, res) => {
  try {
    await Habit.findByIdAndDelete(req.params.id);
    res.json({ message: "Habit deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
};

