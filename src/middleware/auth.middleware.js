import jwt from 'jsonwebtoken';
import errorHelper from "../helpers-utils/error.helper.js";

const authMiddleware = (req, res, next) => {
  try{
    const { authorization } = req.headers;

    if (!authorization) {
      errorHelper.notAuthorizedError('token no proporcionado', 'TOKEN_NOT_PROVIDED'); 
    }

    let tokenInfo;
    
    try {
      tokenInfo = jwt.verify(authorization, process.env.SECRET_KEY);
      req.user = tokenInfo;
      
      next();
    } catch (error) {
      errorHelper.notAuthorizedError('token inválido', 'INVALID_TOKEN');
    }

  }catch (error) {
    next(error);
  }
}

export default authMiddleware;