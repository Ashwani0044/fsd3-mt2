const mongoose = require("mongoose");
const Event = require("../models/Event");
const Registration = require("../models/Registration");

async function createRegistration(req, res, next) {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body || {};
    if (
      typeof studentName !== "string" ||
      !studentName.trim() ||
      typeof rollNumber !== "string" ||
      !rollNumber.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof department !== "string" ||
      !department.trim() ||
      typeof eventId !== "string" ||
      !eventId
    ) {
      return res.status(400).json({ message: "All registration fields are required." });
    }
    if (!mongoose.isValidObjectId(eventId)) {
      return res.status(400).json({ message: "Invalid event ID." });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Selected event was not found." });
    }

    const existingRegistration = await Registration.exists({
      eventId,
      rollNumber: rollNumber.trim(),
    });
    if (existingRegistration) {
      return res.status(409).json({ message: "This student is already registered for this event." });
    }

    const registrationCount = await Registration.countDocuments({ eventId });
    if (registrationCount >= event.maxParticipants) {
      return res.status(409).json({ message: "This event has reached its participant limit." });
    }

    const registration = await Registration.create({
      studentName,
      rollNumber,
      email,
      department,
      eventId,
    });
    return res.status(201).json(registration);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "This student is already registered for this event." });
    }
    return next(error);
  }
}

async function getRegistrations(req, res, next) {
  try {
    const registrations = await Registration.find()
      .populate("eventId", "title category venue eventDate")
      .sort({ createdAt: -1 });
    return res.json(registrations);
  } catch (error) {
    return next(error);
  }
}

module.exports = { createRegistration, getRegistrations };
