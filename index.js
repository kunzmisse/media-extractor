const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/download', async (req, res) => {
    const url = req.query.url;
    const format = req.query.format || 'mp4';

    if (!url) {
        return res.status(400).json({ error: 'URL manquante' });
    }

    try {
        const apiUrl = https://pipedapi.kavin.rocks/streams?url=${encodeURIComponent(url)};
        const response = await axios.get(apiUrl);
        const data = response.data;

        if (format === 'mp4') {
            const video = data.videoStreams?.find(s => s.quality === '720p') || data.videoStreams?.[0];
            if (video) {
                return res.json({ success: true, downloadUrl: video.url, title: data.title });
            }
        } else if (format === 'mp3') {
            const audio = data.audioStreams?.[0];
            if (audio) {
                return res.json({ success: true, downloadUrl: audio.url, title: data.title });
            }
        }
        throw new Error('Aucun stream trouvé');
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Impossible d\'extraire la vidéo' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Serveur MediaExtractor lancé sur le port ${PORT}`);
});
