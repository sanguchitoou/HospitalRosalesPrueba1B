//Creamos la constante
const logoutController = {};

logoutController.logout = async (request, response) => {
  try {
    //Limpiamos la COOKIE
    response.clearCookie("authCookie");

    return response.status(200).json({ message: "Cookie eliminada" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Error al eliminar la cookie" });
  }
};

export default logoutController;
