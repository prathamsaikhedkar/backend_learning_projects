import app from "./app.js";
import connect_db from "./src/db/connect_db.js";
import 'dotenv/config'

const PORT = process.env.PORT || 8000

connect_db()
.then(
    app.listen(PORT, () => {
        console.log(`server running on port ${PORT}`);
    })
)
.catch(err => {
    console.log("error connecting to database");
    process.exit(1)
})