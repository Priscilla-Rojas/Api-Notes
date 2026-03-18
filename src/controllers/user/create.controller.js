import bcrypt from 'bcrypt';
import userService from "../../services/user/index.service.js";
import validateHelper from "../../helpers-utils/validate.helper.js";
import schema from "../../schemas/user/create.schema.js";

const createController = async (req, res, next) => {
  try {
    // Validar esquema
    await validateHelper(schema, req.body)
    // enviar al servicio
    req.body.password = await bcrypt.hashSync(req.body.password, 5);
    await userService.create(req.body);
    // responder
    res.send('Usuario creado correctamente');

  } catch (err) {
    next(err);
    
  }
}

export default createController;