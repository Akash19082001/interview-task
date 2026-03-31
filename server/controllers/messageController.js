const Message = require("../models/Message");
const { encrypt, decrypt } = require("../utils/crypto");

exports.sendMessage = async (data) => {
  const encrypted = encrypt(data.message);
  return await Message.create({
    fromUserId: data.from,
    toUserId: data.to,
    contentEncrypted: encrypted
  });
};

exports.getMessages = async (req, res) => {
  const msgs = await Message.find();

  const result = msgs.map(m => ({
    ...m._doc,
    content: decrypt(m.contentEncrypted)
  }));

  res.json(result);
};