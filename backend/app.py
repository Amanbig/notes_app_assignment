from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uuid
import os
from datetime import datetime

app = FastAPI(title="Notes API", description="A simple notes API with CRUD operations and sharing")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        os.getenv("ALLOWED_URL", "http://localhost:3000"),
        "https://*.vercel.app",
        "https://vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class NoteCreate(BaseModel):
    title: str
    content: str

class NoteUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None

class Note(BaseModel):
    id: str
    title: str
    content: str
    created_at: datetime
    updated_at: datetime
    is_public: bool = False
    share_token: Optional[str] = None

# In-memory storage (in production, use a database)
notes_db = {}

def generate_share_token():
    return str(uuid.uuid4())

@app.get("/")
def read_root():
    return {"message": "Notes API is running", "version": "1.0.0"}

@app.get("/notes", response_model=List[Note])
def get_notes():
    """Get all notes"""
    return list(notes_db.values())

@app.get("/notes/{note_id}", response_model=Note)
def get_note(note_id: str):
    """Get a specific note by ID"""
    if note_id not in notes_db:
        raise HTTPException(status_code=404, detail="Note not found")
    return notes_db[note_id]

@app.post("/notes", response_model=Note)
def create_note(note: NoteCreate):
    """Create a new note"""
    note_id = str(uuid.uuid4())
    now = datetime.now()
    
    new_note = Note(
        id=note_id,
        title=note.title,
        content=note.content,
        created_at=now,
        updated_at=now,
        is_public=False
    )
    
    notes_db[note_id] = new_note
    return new_note

@app.put("/notes/{note_id}", response_model=Note)
def update_note(note_id: str, note_update: NoteUpdate):
    """Update an existing note"""
    if note_id not in notes_db:
        raise HTTPException(status_code=404, detail="Note not found")
    
    existing_note = notes_db[note_id]
    
    if note_update.title is not None:
        existing_note.title = note_update.title
    if note_update.content is not None:
        existing_note.content = note_update.content
    
    existing_note.updated_at = datetime.now()
    notes_db[note_id] = existing_note
    
    return existing_note

@app.delete("/notes/{note_id}")
def delete_note(note_id: str):
    """Delete a note"""
    if note_id not in notes_db:
        raise HTTPException(status_code=404, detail="Note not found")
    
    del notes_db[note_id]
    return {"message": "Note deleted successfully"}

@app.post("/notes/{note_id}/share", response_model=dict)
def share_note(note_id: str):
    """Generate a shareable link for a note"""
    if note_id not in notes_db:
        raise HTTPException(status_code=404, detail="Note not found")
    
    note = notes_db[note_id]
    if not note.share_token:
        note.share_token = generate_share_token()
        note.is_public = True
        notes_db[note_id] = note
    
    return {
        "share_token": note.share_token,
        "share_url": f"/shared/{note.share_token}"
    }

@app.get("/shared/{share_token}", response_model=Note)
def get_shared_note(share_token: str):
    """Get a note by its share token"""
    for note in notes_db.values():
        if note.share_token == share_token and note.is_public:
            return note
    
    raise HTTPException(status_code=404, detail="Shared note not found")

@app.post("/notes/{note_id}/unshare")
def unshare_note(note_id: str):
    """Remove sharing for a note"""
    if note_id not in notes_db:
        raise HTTPException(status_code=404, detail="Note not found")
    
    note = notes_db[note_id]
    note.is_public = False
    note.share_token = None
    notes_db[note_id] = note
    
    return {"message": "Note unshared successfully"}