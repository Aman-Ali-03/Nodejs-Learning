const express = require("express");
const {
  handlerGetAllUsers,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
  handleCreateUserById,
} = require("../controller/user");

const router = express.Router();

router.route("/").get(handlerGetAllUsers)
router.post("/",handleCreateUserById);

router
  .route("/:id")
  .get(handleGetUserById)
  .patch(handleUpdateUserById)
  .delete(handleDeleteUserById);

module.exports = router;
