const ContactMessage = require("../models/ContactMessage");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const submitContactMessage = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object") {
      return res.status(400).json({ message: "Request body is missing or invalid." });
    }

    const { name, email, subject, message } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !normalizedEmail || !trimmedSubject || !trimmedMessage) {
      return res.status(400).json({ message: "Please fill in all required fields." });
    }

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({ message: "Please provide a valid email address." });
    }

    if (trimmedMessage.length < 10) {
      return res.status(400).json({ message: "Message must be at least 10 characters." });
    }

    const saved = await ContactMessage.create({
      name: trimmedName,
      email: normalizedEmail,
      subject: trimmedSubject,
      message: trimmedMessage
    });

    return res.status(201).json({
      message: "Your message has been sent and recorded.",
      id: saved._id
    });
  } catch (error) {
    console.error("Contact submission error:", error.message || error);
    if (error.name === "ValidationError") {
      const firstMsg = Object.values(error.errors || {})[0]?.message;
      return res.status(400).json({ message: firstMsg || "Invalid contact details." });
    }
    return res.status(500).json({
      message: "Unable to submit your message right now. Please try again."
    });
  }
};

module.exports = { submitContactMessage };
