import Contact from '../models/Contact.js'

// @desc    Submit a contact form
// @route   POST /api/contact
export const submitContact = (req, res) => {
  try {
    const { name, email, message } = req.body

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and message',
      })
    }

    const contact = Contact.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Message received successfully! We will get back to you soon.',
      data: contact,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Get all contact messages
// @route   GET /api/contact
export const getMessages = (req, res) => {
  try {
    const messages = Contact.findAll()

    res.json({
      success: true,
      count: messages.length,
      data: messages,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Delete a contact message
// @route   DELETE /api/contact/:id
export const deleteMessage = (req, res) => {
  try {
    const message = Contact.delete(req.params.id)

    if (!message) {
      return res.status(404).json({ success: false, message: 'Message not found' })
    }

    res.json({
      success: true,
      message: 'Message deleted',
      data: message,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
