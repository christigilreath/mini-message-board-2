import { getDBMessages, filterDBMessages } from "../db/queries.js";

const getMessages = async (req, res) => {
  try {
    const messages = await getDBMessages();
    console.log(messages);
    res.render("index", { title: "Homepage", messages: messages });
  } catch (err) {
    console.log(err);
  }
};

const searchMessages = async (req, res, next) => {
  console.log(req.query.search);
  if (req.query.search) {
    const searchMessages = await filterDBMessages(req.query.search);
    res.render("index", { title: "Homepage", messages: searchMessages });
  } else {
    next();
  }
};

export { getMessages, searchMessages };
