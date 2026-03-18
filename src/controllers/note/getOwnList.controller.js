import noteService from "../../services/note/index.service.js";

const getOwnList = async(req, res, next) => {
  try{
    const notes = await noteService.getOwnList(req.user.id);

  res.send({message: "Listado de notas", data: notes});
  }catch(error){
    next(error);
  }
}

export default getOwnList;