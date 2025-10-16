const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
]

function addMessage(text,user){
    messages.push({text:text, user:user, added: new Date()});
}

function getMessages(){
    return messages;
}

module.exports = {addMessage,getMessages};