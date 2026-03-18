import getPool from "../../db/getPool.js";
import errorHelper from "../../helpers-utils/error.helper.js"

const getOwnList = async (userId) => {
  try {
    // conectarnos
    const pool = await getPool();

    // buscamos notas por user_id
    const sqlQuery = 'SELECT title FROM notes WHERE userId = ?';
    const values = [userId];

    const [notes] = await pool.query(sqlQuery, values);

    // Devolvemos las notas encontradas
    return notes;


  } catch (error) {
    errorHelper.internalServerError(error.message, 'GET_NOTES_ERROR');
  }
}
export default getOwnList;
      