import getPool from "../../db/getPool.js";
import errorHelper from "../../helpers-utils/error.helper.js"

const getNoteById = async (noteId) => {
  try {
    // conectarnos
    const pool = await getPool();
    
    // buscamos notas por user_id
    const sqlQuery = 'SELECT * FROM notes WHERE id = ?';
    const values = [noteId];

    const [notes] = await pool.query(sqlQuery, values);

    if (notes.length !== 1) {
      errorHelper.notFoundError('Note not found', 'NOTE_NOT_FOUND');
    }

    // Devolvemos las notas encontradas
    return notes[0];


  } catch (error) {
    errorHelper.internalServerError(error.message, 'GET_NOTES_ERROR');
  }
}
export default getNoteById;
      