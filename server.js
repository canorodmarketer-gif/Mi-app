const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

app.post('/analyze', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL required' });

  try {
    res.json({
      title: "Demo Video",
      description: "Sample metadata from backend.",
      url
    });
  } catch (e) {
    res.status(500).json({ error: e.toString() });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Server running on ' + port));
