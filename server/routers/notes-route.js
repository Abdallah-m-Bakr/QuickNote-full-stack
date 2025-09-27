import express from 'express';
const router = express.Router();
import { 
  createNote, 
  deleteNote, 
  updateNote, 
  getAllNotes, 
  getNote 
} from '../controllers/notes-controllers.js';
import { auth } from '../middlewares/Auth.js';

router.use(auth); 

router.route('/').get(getAllNotes).post(createNote);

router.route('/:id').get(getNote).put(updateNote).delete(deleteNote);

export default router;