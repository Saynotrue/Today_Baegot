const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
  day: { type: String, required: true },
  periods: { type: [String], required: true }
});

const Timetable = mongoose.model('Timetable', timetableSchema);

module.exports = Timetable;
