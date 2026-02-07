const ideaInput = document.getElementById('ideaInput');
const ideaResult = document.getElementById('ideaResult');
const generateIdea = document.getElementById('generateIdea');
const chatInput = document.getElementById('chatInput');
const sendChat = document.getElementById('sendChat');
const themeToggle = document.getElementById('themeToggle');

const suggestions = [
  {
    title: 'Sky Garden Quest',
    detail: 'Ein Cozy-Adventure mit fliegenden Inseln, Crafting und Wetterrätseln.',
  },
  {
    title: 'Pulse Runner',
    detail: 'Ein Rhythmus-Runner, bei dem Beats Power-Ups und Kombos auslösen.',
  },
  {
    title: 'Quantum Chef',
    detail: 'Ein Koop-Strategy-Game mit Zeitmanipulation, um Rezepte zu meistern.',
  },
];

const chatReplies = [
  'Alles klar! Ich erhöhe die Gegner-KI und passe die Spawn-Rate an.',
  'Verstanden! Ich füge zwei neue Power-Ups mit kurzen Erklärungen hinzu.',
  'Ich habe einen Logikfehler im Treffer-Check gefunden und korrigiere ihn.',
];

function renderIdea(topic) {
  const suggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
  const intro = topic ? `Thema: ${topic}` : 'Thema: Freie Wahl';
  ideaResult.innerHTML = `
    <strong>Vorschlag:</strong>
    <p>${intro} – „${suggestion.title}“: ${suggestion.detail}</p>
  `;
}

function addChatMessage(message) {
  const chat = document.querySelector('.chat');
  const userBubble = document.createElement('div');
  userBubble.className = 'bubble user';
  userBubble.textContent = message;

  const aiBubble = document.createElement('div');
  aiBubble.className = 'bubble ai';
  aiBubble.textContent = chatReplies[Math.floor(Math.random() * chatReplies.length)];

  chat.appendChild(userBubble);
  chat.appendChild(aiBubble);
  chat.scrollTop = chat.scrollHeight;
}

generateIdea.addEventListener('click', () => {
  renderIdea(ideaInput.value.trim());
});

sendChat.addEventListener('click', () => {
  const message = chatInput.value.trim();
  if (!message) return;
  addChatMessage(message);
  chatInput.value = '';
});

themeToggle.addEventListener('click', () => {
  const root = document.documentElement;
  const isLight = root.getAttribute('data-theme') === 'light';
  root.setAttribute('data-theme', isLight ? 'dark' : 'light');
  themeToggle.textContent = isLight ? '🌙 Dark' : '☀️ Light';
});
