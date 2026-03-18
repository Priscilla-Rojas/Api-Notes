import getPool from "../../db/getPool.js";
import errorHelper from "../../helpers-utils/error.helper.js"

const createService = async (data) => {
  try {
    // conectarnos
    const pool = await getPool();

    // dar de alta
    const sqlQuery = 'INSERT INTO users (email, password) VALUES (?, ?)';
    const values = [data.email, data.password];

    const [result] = await pool.query(sqlQuery, values);

    if (result.affectedRows === 0) {
      errorHelper.conflictError('No se pudo crear el usuario', 'CREATE_USER_ERROR');
    }

    return result.insertId; 

    // devolver resultado
  } catch (error) {
    errorHelper.internalServerError(error.message, 'CREATE_USER_ERROR');
  }
}
export default createService;