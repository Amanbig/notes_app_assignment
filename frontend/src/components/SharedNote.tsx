'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { notesApi, Note, ApiError } from '@/lib/api';

interface SharedNoteProps {
  shareToken: string;
}

export default function SharedNote({ shareToken }: SharedNoteProps) {
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSharedNote = useCallback(async () => {
    try {
      setLoading(true);
      const sharedNote = await notesApi.getSharedNote(shareToken);
      setNote(sharedNote);
      setError(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load shared note');
    } finally {
      setLoading(false);
    }
  }, [shareToken]);

  useEffect(() => {
    loadSharedNote();
  }, [loadSharedNote]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-lg text-white">Loading shared note...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="bg-gray-800 rounded-lg shadow p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="text-red-400 text-6xl mb-4">⚠️</div>
            <h1 className="text-2xl font-bold text-white mb-2">Note Not Found</h1>
            <p className="text-gray-300 mb-4">{error}</p>
            <Link 
              href="/"
              className="inline-block px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Go to Notes App
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!note) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-lg text-white">Note not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-gray-800 rounded-lg shadow max-w-4xl mx-auto">
          <div className="p-6 border-b border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">{note.title}</h1>
                <p className="text-sm text-gray-300 mt-1">
                  Shared note • Created: {new Date(note.created_at).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-green-700 text-green-200 px-3 py-1 rounded-full text-sm">
                  📤 Shared
                </span>
                <Link 
                  href="/"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Create Your Own Notes
                </Link>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap text-gray-100 leading-relaxed">
                {note.content}
              </div>
            </div>
          </div>
          
          <div className="p-6 border-t border-gray-700 bg-gray-700">
            <div className="text-center text-gray-200">
              <p className="mb-2">💡 Want to create and share your own notes?</p>
              <Link 
                href="/"
                className="inline-block px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Try Notes App
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}