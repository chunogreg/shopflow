const products = [
  {
    name: "Peak Milk 400g",
    price: 5200,
    cost: 4300,
    stock: 24,
    category: "Drinks",
  },
  {
    name: "Indomie Chicken 70g (Single)",
    price: 400,
    cost: 310,
    stock: 180,
    category: "Food",
  },
  {
    name: "Coca-Cola 50cl",
    price: 800,
    cost: 620,
    stock: 48,
    category: "Drinks",
  },
  {
    name: "Golden Penny Rice 5kg",
    price: 11500,
    cost: 9800,
    stock: 9,
    category: "Food",
  },
];

const getProduct = () => {
  return products.map((product) => product);
};
