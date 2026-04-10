const createApp = require("./app");

const app = createApp();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Mini Shop BE API is running on http://localhost:${PORT}`);
});
