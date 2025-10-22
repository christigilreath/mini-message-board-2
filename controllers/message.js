import { findMessage } from "../db/queries.js";

const renderMessage = async (req, res) => {
  const messageId = req.params.id;

  const message = await findMessage(messageId);
  console.log(message);

  res.render("message", { title: `Message`, message });
};

export default renderMessage;
