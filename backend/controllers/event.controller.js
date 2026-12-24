const mongoose = require("mongoose");
const Event = require("../models/Event");

async function createEvent(req, res, next) {
  try {
    const {
      title,
      description,
      category,
      venue,
      eventDate,
      maxParticipants,
    } = req.body || {};

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof category !== "string" ||
      !category ||
      typeof venue !== "string" ||
      !venue.trim() ||
      (typeof eventDate !== "string" && !(eventDate instanceof Date)) ||
      !eventDate ||
      maxParticipants === undefined ||
      maxParticipants === null ||
      maxParticipants === ""
    ) {
      return res.status(400).json({ message: "All event fields are required." });
    }

    const event = await Event.create({
      title,
      description,
      category,
      venue,
      eventDate,
      maxParticipants,
    });
    return res.status(201).json(event);
  } catch (error) {
    return next(error);
  }
}

async function getEvents(req, res, next) {
  try {
    const search = req.query.search?.trim();
    const filter = search
      ? { title: { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }
      : {};
    const events = await Event.find(filter).sort({ eventDate: 1 });
    return res.json(events);
  } catch (error) {
    return next(error);
  }
}

async function deleteEvent(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid event ID." });
    }

    const event = await Event.findByIdAndDelete(id);
    if (!event) {
      return res.status(404).json({ message: "Event not found." });
    }
    return res.json({ message: "Event deleted successfully." });
  } catch (error) {
    return next(error);
  }
}

module.exports = { createEvent, getEvents, deleteEvent };
