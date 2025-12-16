import express from 'express';
import urlRouter from './routes/url.js';
import { connectToMongoDB } from './connect.js';
import URL from './models/url.js';

const app = express();
const port = 8000;

connectToMongoDB('mongodb+srv://manohar:manohar@cluster0.px7gpxy.mongodb.net/?appName=Cluster0');

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/:shortId', async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    { $push: { visitedHistory: { timestamp: Date.now() } } },
    { new: true }
  );

  if (!entry) return res.status(404).send('URL not found');
  console.log(entry);

  res.redirect(entry.redirectUrl);
});










app.use('/url', urlRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
