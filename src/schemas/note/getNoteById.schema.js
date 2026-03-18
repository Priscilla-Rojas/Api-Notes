import joi from 'joi';

const getNoteById = joi.object({
  noteId: joi.number().integer().required()
})


export default getNoteById;