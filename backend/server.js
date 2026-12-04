const express = require('express');
const cors = require('cors');

const app = express();

// Разрешаем запросы с вашего сайта
app.use(cors({
    origin: '*' // Для тестов. Потом можно заменить на 'https://arendamashin51.ru'
}));
app.use(express.json());

// Токен и ID чата берутся из настроек сервера (Environment Variables)
const BOT_TOKEN = process.env.BOT_TOKEN || '9061928987:AAHcqe2DjYQJDlNw_M6AZLAV95B0GoM-G4M';
const CHAT_ID = process.env.CHAT_ID || '-1004404694231';

app.get('/', (req, res) => {
    res.send('Server is running!');
});

// Прием данных с формы
app.post('/send', async (req, res) => {
    try {
        const { name, phone, car, dateFrom, dateTo } = req.body;

        // Формируем текст
        const messageText = `🚗 <b>НОВАЯ ЗАЯВКА!</b>\n\n👤 <b>Имя:</b> ${name}\n📞 <b>Телефон:</b> ${phone}\n🚘 <b>Авто:</b> ${car}\n📅 <b>С:</b> ${dateFrom}\n📅 <b>По:</b> ${dateTo}`;

        const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

        // Отправляем в Telegram
        const telegramResponse = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: messageText,
                parse_mode: 'HTML'
            })
        });

        const data = await telegramResponse.json();

        if (data.ok) {
            res.json({ ok: true });
        } else {
            console.error('Ошибка Telegram:', data);
            res.status(500).json({ ok: false, error: data.description });
        }
    } catch (error) {
        console.error('Ошибка сервера:', error);
        res.status(500).json({ ok: false, error: 'Internal server error' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});