const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for notes (replace with database in production)
let notes = [
  {
    id: 1,
    title: 'Meeting Notes - Product Planning',
    content: 'Discussed Q1 roadmap:\n- New AI features for note summarization\n- Mobile app development\n- User authentication system\n\nAction items:\n- Schedule follow-up with design team\n- Research AI APIs for summarization\n- Create user stories for mobile app',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Project Ideas - MindSummarizer',
    content: 'Core Features:\n✓ Note creation and editing\n✓ AI-powered summarization\n✓ Dark theme interface\n✓ Search functionality\n\nFuture Enhancements:\n- Real-time collaboration\n- Note categories and tags\n- Export to PDF/Markdown\n- Voice notes support\n- Cloud synchronization',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 3,
    title: 'Learning React & TypeScript',
    content: 'Key concepts covered today:\n\n1. React Hooks (useState, useEffect)\n2. TypeScript interfaces and types\n3. Component composition\n4. State management patterns\n5. API integration with fetch\n\nResources:\n- React documentation\n- TypeScript handbook\n- Tailwind CSS guide\n\nPractice projects:\n- Todo app\n- Weather dashboard\n- Note-taking application (this one!)',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

let nextId = 4;

// Routes
app.get('/api/notes', (req, res) => {
  res.json(notes);
});

app.get('/api/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  res.json(note);
});

app.post('/api/notes', (req, res) => {
  const { title, content } = req.body;
  
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  const newNote = {
    id: nextId++,
    title,
    content,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

app.put('/api/notes/:id', (req, res) => {
  const noteId = parseInt(req.params.id);
  const { title, content } = req.body;
  
  const noteIndex = notes.findIndex(n => n.id === noteId);
  
  if (noteIndex === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  notes[noteIndex] = {
    ...notes[noteIndex],
    title,
    content,
    updatedAt: new Date().toISOString()
  };

  res.json(notes[noteIndex]);
});

app.delete('/api/notes/:id', (req, res) => {
  const noteId = parseInt(req.params.id);
  const noteIndex = notes.findIndex(n => n.id === noteId);
  
  if (noteIndex === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  notes.splice(noteIndex, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
