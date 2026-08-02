const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Trip = require("./models/travlr");

const host = process.env.DB_HOST || "127.0.0.1";
const dbURI = `mongodb://${host}/travlr`;

const seedDatabase = async () => {
  try {
    await mongoose.connect(dbURI);
    console.log(`Connected to ${dbURI}`);

    const dataPath = path.join(__dirname, "../../data/trips.json");
    const tripData = JSON.parse(fs.readFileSync(dataPath, "utf8"));

    await Trip.deleteMany({});
    console.log("Existing trip records removed");

    await Trip.insertMany(tripData);
    console.log(`${tripData.length} trip records inserted`);
  } catch (err) {
    console.error("Database seed error:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
    console.log("Database connection closed");
  }
};

seedDatabase();
