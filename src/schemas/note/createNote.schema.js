import joi from 'joi';

const createNote = joi.object({
  titulo: joi.string().required(),
  texto: joi.string().required(),
  categoria: joi.number().required()
})


export default createNote;