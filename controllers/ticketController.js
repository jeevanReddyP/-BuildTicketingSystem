const Ticket = require("../models/ticketModel");

exports.getAll = (req, res) => {
  const tickets = Ticket.findAll();
  res.json(tickets);
};

exports.getById = (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const ticket = Ticket.findById(id);
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });
  res.json(ticket);
};

exports.create = (req, res) => {
  const { title, description, priority, user } = req.body;
  const now = new Date().toISOString();
  const payload = {
    title,
    description,
    priority,
    user,
    status: "pending",
    createdAt: now,
    updatedAt: now
  };
  const ticket = Ticket.create(payload);
  res.status(201).json(ticket);
};

exports.update = (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const { title, description, priority } = req.body;
  const updates = {};
  if (title !== undefined) updates.title = title;
  if (description !== undefined) updates.description = description;
  if (priority !== undefined) updates.priority = priority;
  updates.updatedAt = new Date().toISOString();
  const updated = Ticket.update(id, updates);
  if (!updated) return res.status(404).json({ error: "Ticket not found" });
  res.json(updated);
};

exports.remove = (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const deleted = Ticket.remove(id);
  if (!deleted) return res.status(404).json({ error: "Ticket not found" });
  res.json({ message: "Ticket deleted" });
};

exports.resolve = (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const ticket = Ticket.findById(id);
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });
  if (ticket.status === "resolved") return res.json(ticket);
  const updated = Ticket.update(id, { status: "resolved", updatedAt: new Date().toISOString() });
  res.json(updated);
};
