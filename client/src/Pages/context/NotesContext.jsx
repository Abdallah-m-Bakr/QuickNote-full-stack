import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext.jsx";
import Swal from "sweetalert2";

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const { token } = useContext(AuthContext);
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (token) {
      fetch("http://localhost:5000/notes", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setNotes(data.data || []))
        .catch(() => setNotes([]));
    } else {
      setNotes([]);
    }
  }, [token]);

  // Add Note
  const addNote = async (note) => {
    try {
      const res = await fetch("http://localhost:5000/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(note),
      });
      const data = await res.json();
      if (data.success) {
        setNotes((prev) => [...prev, data.data]);
        Swal.fire("Success", "Note added", "success");
      }
    } catch {
      Swal.fire("Error", "Error adding note", "error");
    }
  };

  // Update Note
  const updateNote = async (id, updates) => {
    try {
      const res = await fetch(`http://localhost:5000/notes/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      if (data.success) {
        setNotes((prev) =>
          prev.map((note) => (note._id === id ? data.data : note))
        );
        Swal.fire("Success", "Note updated", "success");
      }
    } catch {
      Swal.fire("Error", "Error updating note", "error");
    }
  };

  // Delete Note
  const deleteNote = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/notes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setNotes((prev) => prev.filter((n) => n._id !== id));
        Swal.fire("Deleted", "Note deleted", "success");
      }
    } catch {
      Swal.fire("Error", "Error deleting note", "error");
    }
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, updateNote, deleteNote }}>
      {children}
    </NotesContext.Provider>
  );
};
