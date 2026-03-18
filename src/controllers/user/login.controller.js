
import userService from "../../services/user/index.service.js";
import validateHelper from "../../helpers-utils/validate.helper.js";
import schemaLogin from "../../schemas/user/login.schema.js";

const loginController = async (req, res, next) => {
  try {
    // Validar esquema
    await validateHelper(schemaLogin, req.body)
    // enviar al servicio
    const token = await userService.login(req.body);
    // responder
    res.send({ token });

  } catch (err) {
    next(err);
    
  }
}

export default loginController;