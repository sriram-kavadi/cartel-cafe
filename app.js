const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('index', {
    title: 'Cartel Cafe & Bistro | Premium Coffee Experience',
    description: 'Not just coffee. An experience. Visit Cartel Cafe & Bistro for premium coffee, pizza, pasta, and an unmatched ambience.'
  });
});

app.listen(PORT, () => {
  console.log(`Cartel Cafe server running on http://localhost:${PORT}`);
});
