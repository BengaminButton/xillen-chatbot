const readline = require('readline');
const author = 't.me/Bengamin_Button t.me/XillenAdapter';
console.log(author);
console.log('xillen-chatbot: Консольный чат-бот');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
function ask() {
  rl.question('Вы: ', (msg) => {
    if (msg.toLowerCase() === 'выход') {
      console.log('Пока!');
      rl.close();
      return;
    }
    if (msg.toLowerCase().includes('привет')) {
      console.log('Бот: Привет! Чем могу помочь?');
    } else if (msg.toLowerCase().includes('время')) {
      console.log('Бот: Сейчас ' + new Date().toLocaleTimeString());
    } else {
      console.log('Бот: Я вас не понял.');
    }
    ask();
  });
}
ask();

