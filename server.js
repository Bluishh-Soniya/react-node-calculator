
const express = require('express');
const app = express();
const port = 5000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the calculator API!' });
});

app.post('/calculate', (req, res) => {
  const { expression } = req.body;
  if (!expression) {
    return res.status(400).json({ error: 'Expression is required' });
  }

  try {
    // Disclaimer: Using eval() is a security risk in a production environment
    // as it can execute arbitrary code. For this simple calculator example,
    // it is used for simplicity. In a real-world application, you should
    // use a dedicated math expression parser.
    const result = eval(expression);
    res.json({ result });
  } catch (error) {
    res.status(400).json({ error: 'Invalid expression' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
