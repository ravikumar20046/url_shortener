import id from 'short-id';
import URL from '../models/url.js'

const handleGenerateShortUrl = async (req, res) => {
  const body = req.body;
  if(!body.url) return res.status(400).json({ error: 'URL is required' });
  const shortId = id.generate();

  await URL.create({
    shortId,
    redirectUrl: body.url,
    visitedHistory: [],
  });

  return res.json({ shortId } );

}

async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;
  const result = await URL.findOne({ shortId });
  return res.json(
  {
    totalClicks: result.visitedHistory.length,
    analytics: result.visitedHistory
  }
);

}


export { handleGenerateShortUrl, handleGetAnalytics } ;
