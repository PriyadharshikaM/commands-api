console.log("🚀 Starting the server...");
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const data = require('./data.json'); // 🔗 Import from JSON

const app = express();
app.use(bodyParser.json());
app.use(cors());

let foods = data.foods;
let reviews = data.reviews;

// Get all foods or filter by category
app.get('/', (req, res) => {
  res.send('✅ Server is running. Use /foods to get data.');
});

app.get('/foods', (req, res) => {
  const category = req.query.category;
  if (category) {
    const filteredFoods = foods.filter(food => food.category === category);
    res.json(filteredFoods);
  } else {
    res.json(foods);
  }
});

// Get food by ID
app.get('/foods/:id', (req, res) => {
  const foodId = parseInt(req.params.id);
  const food = foods.find(food => food.id === foodId);
  food ? res.json(food) : res.status(404).json({ error: "Food not found" });
});

// Get reviews by food ID
app.get('/foods/:foodId/reviews', (req, res) => {
  const foodId = parseInt(req.params.foodId);
  const foodReviews = reviews.filter(review => review.foodId === foodId);
  res.json(foodReviews);
});

// Add new food
app.post('/foods', (req, res) => {
  const newFood = req.body;
  foods.push(newFood);
  res.status(201).json(newFood);
});

// Update food
app.put('/foods/:id', (req, res) => {
  const foodId = parseInt(req.params.id);
  const index = foods.findIndex(food => food.id === foodId);
  if (index !== -1) {
    foods[index] = req.body;
    res.json(req.body);
  } else {
    res.status(404).json({ error: "Food not found" });
  }
});

// Delete food
app.delete('/foods/:id', (req, res) => {
  const foodId = parseInt(req.params.id);
  const index = foods.findIndex(food => food.id === foodId);
  if (index !== -1) {
    foods.splice(index, 1);
    res.json({ message: "Food deleted successfully" });
  } else {
    res.status(404).json({ error: "Food not found" });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
