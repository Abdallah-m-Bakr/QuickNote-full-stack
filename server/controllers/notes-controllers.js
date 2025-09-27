import Notes from '../models/notes-model.js';

// ======================== Add a New Note ========================
export const createNote = async (req, res) => {
  const userId = req.user;

  try {
    const note = await Notes.create({
      ...req.body,
      userId,
    });
    res.status(201).json({
      success: true,
      data: note,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

// ======================== Get All Notes for Logged-in User ========================
export const getAllNotes = async (req, res) => {
  const userId = req.user;

  try {
    const notes = await Notes.find({ userId });
    res.status(200).json({
      success: true,
      data: notes,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

// ======================== Get Single Note ========================
export const getNote = async (req, res) => {
  const userId = req.user;
  const noteId = req.params.id;

  try {
    const note = await Notes.findOne({ _id: noteId, userId }); 
    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or not authorized',
      });
    }
    res.status(200).json({
      success: true,
      data: note,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

// ======================== Delete a Note ========================
export const deleteNote = async (req, res) => {
  const userId = req.user;
  const noteId = req.params.id;

  try {
    const note = await Notes.findOneAndDelete({ _id: noteId, userId });
    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or not authorized',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Note deleted successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

// ======================== Update a Note ========================
export const updateNote = async (req, res) => {
  const userId = req.user;
  const noteId = req.params.id;

  try {
    const note = await Notes.findOneAndUpdate(
      { _id: noteId, userId },   
      { ...req.body, userId },
      { new: true }
    );
    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or not authorized',
      });
    }
    res.status(200).json({
      success: true,
      data: note,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};
