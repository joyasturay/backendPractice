import app from "./app";
import config from "./config/env";
app.listen(config.port, () => {
  console.log(`port started at ${config.port}`);
});
