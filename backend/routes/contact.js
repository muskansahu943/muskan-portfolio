import express from 'express';
import Contact from '../models/Contact.js';

const router = express.Router();

// @desc    Submit a contact form message
// @route   POST /api/contact
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Simple validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, email, and message.'
      });
    }

    // Basic email validation regex
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    // Create new contact message
    const newContact = new Contact({
      name,
      email,
      subject: subject || 'No Subject',
      message
    });

    // Save to database
    await newContact.save();

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
      data: {
        id: newContact._id,
        name: newContact.name,
        createdAt: newContact.createdAt
      }
    });

  } catch (error) {
    console.error(`Error saving contact message: ${error.message}`);
    return res.status(500).json({
      success: false,
      message: 'Server error. Please try again later or email me directly at muskansahu2004@gmail.com'
    });
  }
});

// @desc    Get all contact messages (useful for development/testing verification)
// @route   GET /api/contact
// @access  Private (Mock security for development)
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts
    });
  } catch (error) {
    console.error(`Error fetching contact messages: ${error.message}`);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching messages.'
    });
  }
});

export default router;
