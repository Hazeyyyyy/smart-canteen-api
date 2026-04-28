const express = require(`express`);
const cors = require(`cors`);
const path = require(`path`);

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

let menu = [
  {
    id: 1,
    name: 'Burger',
    price: 50,
    status: 'available',
  },
  {
    id: 2,
    name: 'Fries',
    price: 30,
    status: 'available',
  },
];

let orders = [];

app.get('/', (req, res) => {
  res.send('Smart Canteen API is running');
});

app.get('/api/menu', (req, res) => {
  res.json(menu);
});

app.post('/api/menu', (req, res) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({
      message: 'name and price are required',
    });
  }

  const newItem = {
    id: menu.length + 1,
    name,
    price,
    status: 'available',
  };

  menu.push(newItem);

  res.status(201).json({
    message: 'Menu added successfully',
    data: newItem,
  });
});

app.put('/api/menu/:id', (req, res) => {
  const item = menu.find((m) => m.id == req.params.id);

  if (!item) {
    return res.status(404).json({
      message: 'Menu item not found',
    });
  }

  item.name = req.body.name || item.name;
  item.price = req.body.price || item.price;

  res.json({
    message: 'Menu updated successfully',
    data: item,
  });
});

app.delete('/api/menu/:id', (req, res) => {
  const id = Number(req.params.id);

  const exists = menu.find((m) => m.id === id);

  if (!exists) {
    return res.status(404).json({
      message: 'Menu item not found',
    });
  }

  menu = menu.filter((m) => m.id !== id);

  res.json({
    message: 'Menu deleted successfully',
    data: menu,
  });
});

app.post('/api/orders', (req, res) => {
  const { userId, foodName, quantity } = req.body;

  if (!userId || !foodName || !quantity) {
    return res.status(400).json({
      message: 'Missing required fields',
    });
  }

  const order = {
    id: orders.length + 1,
    userId,
    foodName,
    quantity,
    queueNumber: orders.length + 1,
    status: 'pending',
  };

  orders.push(order);

  res.status(201).json({
    message: 'Order placed successfully',
    data: order,
  });
});

app.get('/api/orders', (req, res) => {
  res.json(orders);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
