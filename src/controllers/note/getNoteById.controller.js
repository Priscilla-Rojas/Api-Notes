import validateHelper from "../../helpers-utils/validate.helper.js";
import noteService from "../../services/note/index.service.js";
import schema from "../../schemas/note/getNoteById.schema.js";

const getNoteById = async(req, res, next) => {
  try{
    const { noteId } = req.params;

    await validateHelper(schema, {noteId} );

    const note = await noteService.getNoteById(noteId);

    res.send({message: "Nota obtenida", data: note});
    
  }catch(error){
    next(error);
  }
}

export default getNoteById;