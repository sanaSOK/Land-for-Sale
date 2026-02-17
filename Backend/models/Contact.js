// Contact Model — stores contact form submissions in memory
// Replace with Mongoose schema when adding MongoDB

let messages = []
let nextId = 1

const Contact = {
  // Get all messages
  findAll() {
    return [...messages]
  },

  // Find message by ID
  findById(id) {
    return messages.find(m => m.id === Number(id)) || null
  },

  // Create a new message
  create({ name, email, phone, subject, message }) {
    const newMessage = {
      id: nextId++,
      name,
      email,
      phone: phone || null,
      subject: subject || 'General Inquiry',
      message,
      createdAt: new Date().toISOString(),
      read: false,
    }
    messages.push(newMessage)
    return newMessage
  },

  // Delete a message
  delete(id) {
    const index = messages.findIndex(m => m.id === Number(id))
    if (index === -1) return null
    return messages.splice(index, 1)[0]
  },
}

export default Contact
