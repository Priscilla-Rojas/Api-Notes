
import getPool from "../../db/getPool.js";
import errorHelper from "../../helpers-utils/error.helper.js"

const createNoteService = async (note, userId) => {
  try {
    // conectarnos
    const pool = await getPool();

    // dar de alta
    const sqlQuery = 'INSERT INTO notes (title, text, userId, categoryId) VALUES (?, ?, ?, ?)';
    const values = [note.titulo, note.texto, userId, note.categoria];

    const [response] = await pool.query(sqlQuery, values);

    if (response.affectedRows !== 1) {
      errorHelper.conflictError('No se pudo crear la nota', 'CREATE_NOTE_ERROR');
    }

    return response.insertId; 

    // devolver resultado
  } catch (error) {
    errorHelper.internalServerError(error.message, 'CREATE_NOTE _ERROR');
  }
}
export default createNoteService;