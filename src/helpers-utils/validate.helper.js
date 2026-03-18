import errorHelper from "./error.helper.js";

const validateHelper = async(schema, data) => {
  try {
    await schema.validateAsync(data);
  } catch (error) {
    console.log(error);
    errorHelper.badRequestError(error.details[0]?.message);
  }
}

export default validateHelper;