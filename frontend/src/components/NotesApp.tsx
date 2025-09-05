'use client';

import { useState, useEffect } from 'react';
import { notesApi, Note, NoteCreate, NoteUpdate, ApiError } from '@/lib/api';

export default function NotesApp() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      setLoading(true);
      const fetchedNotes = await notesApi.getNotes();
      setNotes(fetchedNotes);
      setError(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNote = async () => {
    if (!title.trim() || !content.trim()) {
      setError('Title and content are required');
      return;
    }

    try {
      const newNote: NoteCreate = { title: title.trim(), content: content.trim() };
      const createdNote = await notesApi.createNote(newNote);
      setNotes([createdNote, ...notes]);
      setTitle('');
      setContent('');
      setIsCreating(false);
      setSelectedNote(createdNote);
      setError(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to create note');
    }
  };

  const handleUpdateNote = async () => {
    if (!selectedNote || !title.trim() || !content.trim()) {
      setError('Title and content are required');
      return;
    }

    try {
      const updateData: NoteUpdate = { title: title.trim(), content: content.trim() };
      const updatedNote = await notesApi.updateNote(selectedNote.id, updateData);
      setNotes(notes.map(note => note.id === selectedNote.id ? updatedNote : note));
      setSelectedNote(updatedNote);
      setIsEditing(false);
      setError(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to update note');
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    if (!confirm('Are you sure you want to delete this note?')) return;

    try {
      await notesApi.deleteNote(noteId);
      setNotes(notes.filter(note => note.id !== noteId));
      if (selectedNote?.id === noteId) {
        setSelectedNote(null);
      }
      setError(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to delete note');
    }
  };

  const handleShareNote = async (noteId: string) => {
    try {
      const result = await notesApi.shareNote(noteId);
      const fullShareUrl = `${window.location.origin}/shared/${result.share_token}`;
      setShareUrl(fullShareUrl);
      
      // Update the note in the list to reflect sharing status
      const updatedNote = await notesApi.getNote(noteId);
      setNotes(notes.map(note => note.id === noteId ? updatedNote : note));
      if (selectedNote?.id === noteId) {
        setSelectedNote(updatedNote);
      }
      setError(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to share note');
    }
  };

  const handleUnshareNote = async (noteId: string) => {
    try {
      await notesApi.unshareNote(noteId);
      
      // Update the note in the list to reflect unsharing status
      const updatedNote = await notesApi.getNote(noteId);
      setNotes(notes.map(note => note.id === noteId ? updatedNote : note));
      if (selectedNote?.id === noteId) {
        setSelectedNote(updatedNote);
      }
      setShareUrl(null);
      setError(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to unshare note');
    }
  };

  const startCreating = () => {
    setIsCreating(true);
    setIsEditing(false);
    setSelectedNote(null);
    setTitle('');
    setContent('');
    setShareUrl(null);
  };

  const startEditing = (note: Note) => {
    setIsEditing(true);
    setIsCreating(false);
    setSelectedNote(note);
    setTitle(note.title);
    setContent(note.content);
    setShareUrl(null);
  };

  const selectNote = (note: Note) => {
    setSelectedNote(note);
    setIsCreating(false);
    setIsEditing(false);
    setTitle('');
    setContent('');
    setShareUrl(null);
  };

  const cancelEdit = () => {
    setIsCreating(false);
    setIsEditing(false);
    setTitle('');
    setContent('');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-lg text-white">Loading notes...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">My Notes</h1>
          <p className="text-gray-300">Create, edit, and share your notes</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-900 border border-red-600 text-red-200 rounded">
            {error}
            <button 
              onClick={() => setError(null)}
              className="ml-2 text-red-300 hover:text-red-100"
            >
              ×
            </button>
          </div>
        )}

        {shareUrl && (
          <div className="mb-6 p-4 bg-green-900 border border-green-600 text-green-200 rounded">
            <p className="mb-2 text-green-100">Note shared successfully! Share this link:</p>
            <div className="flex items-center gap-2">
              <input 
                type="text" 
                value={shareUrl} 
                readOnly 
                className="flex-1 p-2 border border-gray-600 rounded bg-gray-800 text-white"
              />
              <button 
                onClick={() => copyToClipboard(shareUrl)}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Copy
              </button>
            </div>
            <button 
              onClick={() => setShareUrl(null)}
              className="mt-2 text-green-300 hover:text-green-100"
            >
              Close
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Notes List */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-white">Notes ({notes.length})</h2>
                <button
                  onClick={startCreating}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  New Note
                </button>
              </div>
              
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {notes.length === 0 ? (
                  <p className="text-gray-300 text-center py-8">No notes yet. Create your first note!</p>
                ) : (
                  notes.map((note) => (
                    <div
                      key={note.id}
                      onClick={() => selectNote(note)}
                      className={`p-3 border rounded cursor-pointer hover:bg-gray-700 ${
                        selectedNote?.id === note.id ? 'border-blue-400 bg-gray-700' : 'border-gray-600'
                      }`}
                    >
                      <h3 className="font-medium truncate text-white">{note.title}</h3>
                      <p className="text-sm text-gray-300 truncate">{note.content}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-400">
                          {new Date(note.updated_at).toLocaleDateString()}
                        </span>
                        {note.is_public && (
                          <span className="text-xs bg-green-700 text-green-200 px-2 py-1 rounded">
                            Shared
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Note Editor/Viewer */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-lg shadow p-6">
              {isCreating || isEditing ? (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-white">
                      {isCreating ? 'Create New Note' : 'Edit Note'}
                    </h2>
                    <button
                      onClick={cancelEdit}
                      className="text-gray-300 hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Note title..."
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full p-3 border border-gray-600 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    
                    <textarea
                      placeholder="Write your note content here..."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      rows={12}
                      className="w-full p-3 border border-gray-600 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    />
                    
                    <div className="flex gap-2">
                      <button
                        onClick={isCreating ? handleCreateNote : handleUpdateNote}
                        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        {isCreating ? 'Create Note' : 'Save Changes'}
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-500"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              ) : selectedNote ? (
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-white">{selectedNote.title}</h2>
                      <p className="text-sm text-gray-400">
                        Created: {new Date(selectedNote.created_at).toLocaleString()} | 
                        Updated: {new Date(selectedNote.updated_at).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => startEditing(selectedNote)}
                        className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                      >
                        Edit
                      </button>
                      {selectedNote.is_public ? (
                        <button
                          onClick={() => handleUnshareNote(selectedNote.id)}
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          Unshare
                        </button>
                      ) : (
                        <button
                          onClick={() => handleShareNote(selectedNote.id)}
                          className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                        >
                          Share
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteNote(selectedNote.id)}
                        className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  
                  <div className="prose max-w-none">
                    <div className="whitespace-pre-wrap bg-gray-700 p-4 rounded border border-gray-600 text-gray-100 leading-relaxed">
                      {selectedNote.content}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <h2 className="text-xl font-semibold text-white mb-2">No note selected</h2>
                  <p className="text-gray-300 mb-4">Select a note from the list or create a new one</p>
                  <button
                    onClick={startCreating}
                    className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Create Your First Note
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}