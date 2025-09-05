// API utility functions for Notes App

export interface Note {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
  is_public: boolean;
  share_token?: string;
}

export interface NoteCreate {
  title: string;
  content: string;
}

export interface NoteUpdate {
  title?: string;
  content?: string;
}

export class ApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Generic API call function - routes through Next.js API routes
 */
async function apiCall<T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  try {
    const response = await fetch(`/api${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(errorData.detail || 'API call failed', response.status);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Network error or server unavailable');
  }
}

// Notes API functions
export const notesApi = {
  // Get all notes
  getNotes: (): Promise<Note[]> => apiCall('/notes'),

  // Get a specific note
  getNote: (id: string): Promise<Note> => apiCall(`/notes/${id}`),

  // Create a new note
  createNote: (note: NoteCreate): Promise<Note> => 
    apiCall('/notes', {
      method: 'POST',
      body: JSON.stringify(note),
    }),

  // Update a note
  updateNote: (id: string, note: NoteUpdate): Promise<Note> =>
    apiCall(`/notes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(note),
    }),

  // Delete a note
  deleteNote: (id: string): Promise<{ message: string }> =>
    apiCall(`/notes/${id}`, {
      method: 'DELETE',
    }),

  // Share a note
  shareNote: (id: string): Promise<{ share_token: string; share_url: string }> =>
    apiCall(`/notes/${id}/share`, {
      method: 'POST',
    }),

  // Unshare a note
  unshareNote: (id: string): Promise<{ message: string }> =>
    apiCall(`/notes/${id}/unshare`, {
      method: 'POST',
    }),

  // Get shared note
  getSharedNote: (shareToken: string): Promise<Note> =>
    apiCall(`/shared/${shareToken}`),
};
