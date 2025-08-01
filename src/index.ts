import dotenv from "dotenv";
import app from "./app";

dotenv.config();

const port = Number(process.env.PORT) || 8000;

const server = app.listen(port, () => {
  const addressInfo = server.address();

  if (addressInfo && typeof addressInfo === "object") {
    const host =
      addressInfo.address === "::" ? "localhost" : addressInfo.address;
    const port = addressInfo.port;
    console.log(`Server is running at http://${host}:${port}`);
  } else {
    console.log(`Server is running on port ${port}`);
  }
});
