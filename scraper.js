const axios = require('axios');
const cheerio = require('cheerio');

const url = 'http://quotes.toscrape.com/';

async function scrapeQuotes() {
  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    $('.quote').each((index, element) => {
      const quote = $(element).find('.text').text();
      const author = $(element).find('.author').text();

      console.log(`${index + 1}. ${quote} — ${author}`);
    });

  } catch (error) {
    console.error('Error fetching data:', error.message);
  }
}

scrapeQuotes();
