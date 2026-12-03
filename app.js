const form = document.getElementById('chatForm');
const input = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const messagesEl = document.getElementById('messages');
const welcomeState = document.getElementById('welcomeState');
const chat = document.getElementById('chat');

const history = [];
let busy = false;

function scrollToBottom() {
  requestAnimationFrame(() => { chat.scrollTop = chat.scrollHeight; });
}

function setWelcomeVisibility() {
  welcomeState.classList.toggle('hidden', history.length > 0);
}

function addMessage(role, text, { typing = false } = {}) {
  const row = document.createElement('div');
  row.className = `message ${role}${typing ? ' typing' : ''}`;
  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = role === 'assistant' ? 'MH' : 'YOU';
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  if (typing) {
    bubble.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
  } else {
    bubble.textContent = text;
  }
  row.append(avatar, bubble);
  messagesEl.appendChild(row);
  scrollToBottom();
  return row;
}

function autoResize() {
  input.style.height = 'auto';
  input.style.height = `${Math.min(input.scrollHeight, 120)}px`;
}

async function sendMessage(text) {
  const clean = text.trim();
  if (!clean || busy) return;

  busy = true;
  sendButton.disabled = true;
  input.disabled = true;

  history.push({ role: 'user', content: clean });
  setWelcomeVisibility();
  addMessage('user', clean);
  input.value = '';
  autoResize();

  const typingRow = addMessage('assistant', '', { typing: true });

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history.slice(-10) })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'The Digital Twin is unavailable right now.');

    typingRow.remove();
    const reply = (data.reply || '').trim() || 'I do not have enough information in Mostafa’s professional profile to answer that confidently.';
    history.push({ role: 'assistant', content: reply });
    addMessage('assistant', reply);
  } catch (error) {
    typingRow.remove();
    addMessage('assistant', error.message || 'Something went wrong. Please try again.');
  } finally {
    busy = false;
    sendButton.disabled = false;
    input.disabled = false;
    input.focus();
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  sendMessage(input.value);
});

input.addEventListener('input', autoResize);
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

document.querySelectorAll('[data-prompt]').forEach((button) => {
  button.addEventListener('click', () => sendMessage(button.dataset.prompt));
});
