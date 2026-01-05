import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { NoteEditor } from './components/NoteEditor';

const API_BASE_URL = 'http://localhost:3001/api';

interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [filteredNotes, setFilteredNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch notes from server
  const fetchNotes = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/notes`);
      if (!response.ok) throw new Error('Failed to fetch notes');
      const data = await response.json();
      setNotes(data);
      setFilteredNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  // Create new note
  const createNote = async () => {
    try {
      const newNote = {
        title: 'New Note',
        content: 'Start writing your thoughts here...'
      };
      
      const response = await fetch(`${API_BASE_URL}/notes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newNote),
      });
      
      if (!response.ok) throw new Error('Failed to create note');
      const createdNote = await response.json();
      
      setNotes([createdNote, ...notes]);
      setFilteredNotes([createdNote, ...filteredNotes]);
      setSelectedNote(createdNote);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  };

  // Update note
  const updateNote = async (updatedNote: Note) => {
    try {
      const response = await fetch(`${API_BASE_URL}/notes/${updatedNote.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedNote),
      });
      
      if (!response.ok) throw new Error('Failed to update note');
      const savedNote = await response.json();
      
      const updatedNotes = notes.map(note => 
        note.id === savedNote.id ? savedNote : note
      );
      setNotes(updatedNotes);
      setFilteredNotes(updatedNotes);
      setSelectedNote(savedNote);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  };

  // Delete note
  const deleteNote = async (noteId: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/notes/${noteId}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) throw new Error('Failed to delete note');
      
      const updatedNotes = notes.filter(note => note.id !== noteId);
      setNotes(updatedNotes);
      setFilteredNotes(updatedNotes);
      
      if (selectedNote && selectedNote.id === noteId) {
        setSelectedNote(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  };

  // Handle note selection
  const handleNoteSelect = async (noteId: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/notes/${noteId}`);
      if (!response.ok) throw new Error('Failed to fetch note');
      const note = await response.json();
      setSelectedNote(note);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  };

  // Handle search
  const handleSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) {
      setFilteredNotes(notes);
    } else {
      const filtered = notes.filter(note =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredNotes(filtered);
    }
  };

  // Handle AI summarization
  const handleAISummarize = async () => {
    if (!selectedNote) return;
    
    // This is a placeholder for AI functionality
    const summary = `🤖 AI Summary: ${selectedNote.content.substring(0, 100)}...`;
    
    const updatedNote = {
      ...selectedNote,
      content: `${selectedNote.content}\n\n---\n${summary}`
    };
    
    await updateNote(updatedNote);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
          <p className="mt-4 text-gray-300">Loading notes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">Error</h2>
          <p className="text-gray-300">{error}</p>
          <button
            onClick={fetchNotes}
            className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-900">
      <Sidebar
        notes={filteredNotes}
        onNoteSelect={handleNoteSelect}
        selectedNoteId={selectedNote?.id}
        onNewNote={createNote}
        onSearch={handleSearch}
      />
      <div className="flex-1 flex flex-col bg-gray-800">
        {/* AI Summarize Button */}
        {selectedNote && (
          <div className="p-4 border-b border-gray-700">
            <button
              onClick={handleAISummarize}
              className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-lg transition-colors font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              Summarize with AI
            </button>
          </div>
        )}
        
        <NoteEditor
          note={selectedNote}
          onSave={updateNote}
          onDelete={deleteNote}
        />
      </div>
    </div>
  );
}

export default App;
