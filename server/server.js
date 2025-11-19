require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Issue = require('./models/Issue');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/issuetracker')
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

// Routes

// GET /api/issues - Fetch all issues
app.get('/api/issues', async (req, res) => {
  try {
    const issues = await Issue.find().sort({ created: -1 });
    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching issues', error: error.message });
  }
});

// POST /api/issues - Create a new issue
app.post('/api/issues', async (req, res) => {
  try {
    const { title, description, owner, status, effort, due } = req.body;
    
    const newIssue = new Issue({
      title,
      description,
      owner,
      status: status || 'New',
      effort,
      due
    });

    const savedIssue = await newIssue.save();
    res.status(201).json(savedIssue);
  } catch (error) {
    res.status(400).json({ message: 'Error creating issue', error: error.message });
  }
});

// PUT /api/issues/:id - Update an issue
app.put('/api/issues/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const updatedIssue = await Issue.findByIdAndUpdate(id, updates, { 
      new: true,
      runValidators: true 
    });
    
    if (!updatedIssue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    
    res.json(updatedIssue);
  } catch (error) {
    res.status(400).json({ message: 'Error updating issue', error: error.message });
  }
});

// DELETE /api/issues/:id - Delete an issue
app.delete('/api/issues/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedIssue = await Issue.findByIdAndDelete(id);
    
    if (!deletedIssue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    
    res.json({ message: 'Issue deleted successfully', issue: deletedIssue });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting issue', error: error.message });
  }
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Issue Tracker API is running!',
    endpoints: {
      'GET /api/issues': 'Fetch all issues',
      'POST /api/issues': 'Create a new issue',
      'PUT /api/issues/:id': 'Update an issue',
      'DELETE /api/issues/:id': 'Delete an issue',
      'GET /api/health': 'Health check'
    },
    frontend: 'http://localhost:5173'
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
