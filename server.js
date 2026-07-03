const WebSocket = require('ws');
const admin = require('firebase-admin');

// 🔥 إعداد Firebase باستخدام عنوان URL الخاص بك
admin.initializeApp({
  credential: admin.credential.applicationDefault(), // سيتم تفعيله في الخطوة التالية
  databaseURL: "https://alphacoreexe-chat-default-rtdb.firebaseio.com/" // <-- ضع رابطك هنا
});

const db = admin.database();
const wss = new WebSocket.Server({ port: process.env.PORT || 8080 });

console.log('🚀 WebSocket Server running with Firebase!');

wss.on('connection', (ws) => {
  console.log('🟢 New client connected');

  ws.on('message', async (message) => {
    try {
      const data = JSON.parse(message);
      console.log('📨 Received:', data);

      // حفظ الرسالة في Firebase
      if (data.type === 'chat') {
        const messageRef = db.ref('messages').push();
        await messageRef.set({
          username: data.username || 'Anonymous',
          message: data.message,
          timestamp: Date.now()
        });
        console.log('✅ Message saved to Firebase');
      }

      // يمكنك إضافة منطق البث للعملاء الآخرين هنا

    } catch (error) {
      console.error('❌ Error:', error);
    }
  });

  ws.on('close', () => console.log('🔴 Client disconnected'));
});