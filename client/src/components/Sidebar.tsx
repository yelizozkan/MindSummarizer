import React, { useState } from 'react';
import { Menu, X, Plus, Search, FileText, Settings, LogOut } from 'lucide-react';

interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

interface SidebarProps {
  notes: Note[];
  onNoteSelect: (id: number) => void;
  selectedNoteId?: number;
  onNewNote: () => void;
  onSearch: (term: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  notes, 
  onNoteSelect, 
  selectedNoteId, 
  onNewNote, 
  onSearch 
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);
    onSearch(term);
  };

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className={`${isCollapsed ? 'w-16' : 'w-64'} bg-gray-900 text-white h-screen transition-all duration-300 flex flex-col shadow-xl`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-800 flex items-center justify-between">
        {!isCollapsed && (
          <h1 className="text-xl font-bold text-purple-400">MindSummarizer</h1>
        )}
        <button
          onClick={toggleCollapse}
          className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          {isCollapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      {/* Search Bar */}
      {!isCollapsed && (
        <div className="p-4 border-b border-gray-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-2 bg-gray-800 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>
      )}

      {/* New Note Button */}
      {!isCollapsed && (
        <div className="p-4">
          <button
            onClick={onNewNote}
            className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition-colors"
          >
            <Plus size={16} />
            <span>New Note</span>
          </button>
        </div>
      )}

      {/* Notes List */}
      <div className="flex-1 overflow-y-auto">
        {notes.map((note) => (
          <div
            key={note.id}
            onClick={() => onNoteSelect(note.id)}
            className={`p-4 border-b border-gray-800 cursor-pointer transition-colors ${
              selectedNoteId === note.id
                ? 'bg-gray-800 border-l-4 border-l-purple-500'
                : 'hover:bg-gray-800'
            }`}
          >
            {!isCollapsed && (
              <div className="flex items-start gap-3">
                <FileText size={16} className="text-gray-400 mt-1 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-white truncate">{note.title}</h3>
                  <p className="text-sm text-gray-400 truncate mt-1">{note.content}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(note.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            )}
            {isCollapsed && (
              <div className="flex justify-center">
                <FileText size={16} className="text-gray-400" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-gray-800">
          <div className="flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 p-2 rounded-lg hover:bg-gray-800 transition-colors">
              <Settings size={16} />
              <span className="text-sm">Settings</span>
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 p-2 rounded-lg hover:bg-gray-800 transition-colors">
              <LogOut size={16} />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
