import validateHelper from "../../helpers-utils/validate.helper.js";
import noteService from "../../services/note/index.service.js";
import schema from "../../schemas/note/upDateNote.schema.js";

const upDateNote = async(req, res, next) => {
  try{
    const { noteId } = req.params;
    const noteData = { ...req.body, id: noteId };
    await validateHelper(schema, noteData );

    const note = await noteService.upDateNote(noteData, req.user.id);

    res.send({ message: "Nota actualizada correctamente" });
    
  }catch(error){
    next(error);
  }
}

export default upDateNote;