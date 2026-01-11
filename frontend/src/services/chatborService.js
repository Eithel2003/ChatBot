const API_URL = 'http://localhost:3001/api/chat';
const API_KEY = 'chatbot123';

export async function sendMessage(message) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY
    },
    body: JSON.stringify({ message })
  });

  if (!response.ok) {
    throw new Error('Error en el servidor');
  }

  return response.json();
}
