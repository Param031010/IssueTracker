const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String 
  },
  owner: { 
    type: String,
    required: true
  },
  status: { 
    type: String, 
    enum: ['New', 'In Progress', 'Closed'], 
    default: 'New' 
  },
  effort: { 
    type: Number,
    min: 0
  },
  created: { 
    type: Date, 
    default: Date.now 
  },
  due: { 
    type: Date 
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Issue', issueSchema);
