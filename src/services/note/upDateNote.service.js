
import getPool from "../../db/getPool.js";
import errorHelper from "../../helpers-utils/error.helper.js"

const upDateNoteService = async (note, userId) => {
  try {
    // conectarnos
    const pool = await getPool();

    // dar de alta
    const [notes] = await pool.query('SELECT * FROM notes WHERE Id = ?', [ note.id ])

    if (notes.length !== 1) {
      errorHelper.notFoundError('Nota no encontrada', 'NOTE_NOT_FOUND')
    }

    if (notes[0].userId !== userId) {
      errorHelper.notAuthorizedError(
        'No está autorizado para editar esta nota'
      )
    }

    const sqlQuery =
      'UPDATE notes SET title = ?, text = ?, categoryId = ? WHERE id = ? '
    const values = [note.titulo, note.texto, note.categoria, note.id]

    const [response] = await pool.query(sqlQuery, values);

    if (response.affectedRows !== 1) {
      errorHelper.conflictError('No se pudo actualizar la nota', 'UPDATE_NOTE_ERROR');
    }

    return response.insertId; 

    // devolver resultado
  } catch (error) {
    errorHelper.internalServerError(error.message, 'UPDATE_NOTE _ERROR');
  }
}
export default upDateNoteService;