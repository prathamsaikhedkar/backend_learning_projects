import app from './src/app.js'
import connect_db from './src/db/connect_db.js'

const PORT = process.env.PORT || 8000

connect_db()
.then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
})
.catch((err) => {
  console.error("Failed to connect to the database:", err);
  process.exit(1); 
})