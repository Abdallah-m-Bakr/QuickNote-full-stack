import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { NotesContext } from "../context/NotesContext.jsx";

export default function Home() {
  const { token } = useContext(AuthContext);
  const { notes, deleteNote, updateNote } = useContext(NotesContext);

  const [editingNote, setEditingNote] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  if (!token) {
    return (
      <main className="container my-5" style={{ padding: "70px 0px" }}>
        <h3 className="text-center text-muted">
          Please login to see your notes.
        </h3>
      </main>
    );
  }

  const openEditModal = (note) => {
    setEditingNote(note);
    setTitle(note.title);
    setDescription(note.description);
  };

  const handleUpdate = async () => {
    await updateNote(editingNote._id, { title, description });
    setEditingNote(null);
  };

  return (
    <main className="container my-5" style={{ padding: "70px 0px" }}>
      <div className="row g-4">
        {notes.length > 0 ? (
          notes.map((note) => (
            <div key={note._id} className="col-10 col-md-6 col-lg-4 mx-auto">
              <div
                className="card h-100 shadow-sm"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.8)" }}
              >
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mt-1">
                    <h5 className="card-title mb-1">{note.title}</h5>
                  </div>
                  <p className="card-text text-secondary flex-grow-1 mt-2">
                    {note.description}
                  </p>
                  <div className="d-flex justify-content-between align-items-center mt-3 text-muted small">
                    <div>
                      <button
                        className="btn btn-link text-danger p-0 me-3"
                        onClick={() => deleteNote(note._id)}
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                      <button
                        className="btn btn-link text-primary p-0"
                        onClick={() => openEditModal(note)}
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <h5 className="text-center text-muted">No notes found.</h5>
        )}
      </div>

      {/* Edit Note Modal */}
      {editingNote && (
        <div className="modal fade show" style={{ display: "block" }}>
          <div className="modal-dialog">
            <div className="modal-content shadow">
              <div className="modal-header">
                <h5 className="modal-title">Edit Note</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setEditingNote(null)}
                ></button>
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-3"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Title"
                />
                <textarea
                  className="form-control"
                  rows="4"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Description"
                ></textarea>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setEditingNote(null)}
                >
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleUpdate}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
