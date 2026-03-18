import validateHelper from "../../helpers-utils/validate.helper.js";
import noteService from "../../services/note/index.service.js";
import schema from "../../schemas/note/createNote.schema.js";

const createNote = async(req, res, next) => {
  try{
    
    await validateHelper(schema, req.body );

    const note = await noteService.createNote(req.body, req.user.id);

    res.send({ message: "Nota creada correctamente" });
    
  }catch(error){
    next(error);
  }
}

export default createNote;