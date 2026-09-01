const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

const SONGS_FILE = path.join(__dirname, 'songs.json');

app.get('/songs', (req, res) => {
  const songs = loadSongs();
  res.json(songs);
});

app.post('/songs', (req, res) => {
  const { title, artist } = req.body;
  if (!title || !artist) {
    return res.status(400).json({ error: 'Title and artist are required' });
  }
  const songs = loadSongs();
  const newSong = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    title,
    artist,
    createdAt: new Date().toISOString()
  };
  songs.push(newSong);
  saveSongs(songs);
  res.status(201).json(newSong);
});

app.put('/songs/:id', (req, res) => {
  const songs = loadSongs();
  const index = songs.findIndex(s => s.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Song not found' });
  }
  songs[index] = { ...songs[index], ...req.body };
  saveSongs(songs);
  res.json(songs[index]);
});

app.delete('/songs/:id', (req, res) => {
  const songs = loadSongs().filter(s => s.id !== req.params.id);
  saveSongs(songs);
  res.status(204).send();
});

function loadSongs() {
  try {
    const data = fs.readFileSync(SONGS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function saveSongs(songs) {
  fs.writeFileSync(SONGS_FILE, JSON.stringify(songs, null, 2));
}

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
