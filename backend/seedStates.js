
require("dotenv").config();
const mongoose = require("mongoose");
const State = require("./models/State");

const states = [
  { name: "Andhra Pradesh", capital: "Amaravati", region: "South", totalConstituencies: 175, lokSabhaSeats: 25 },
  { name: "Arunachal Pradesh", capital: "Itanagar", region: "Northeast", totalConstituencies: 60, lokSabhaSeats: 2 },
  { name: "Assam", capital: "Dispur", region: "Northeast", totalConstituencies: 126, lokSabhaSeats: 14 },
  { name: "Bihar", capital: "Patna", region: "East", totalConstituencies: 243, lokSabhaSeats: 40 },
  { name: "Chhattisgarh", capital: "Raipur", region: "Central", totalConstituencies: 90, lokSabhaSeats: 11 },
  { name: "Goa", capital: "Panaji", region: "West", totalConstituencies: 40, lokSabhaSeats: 2 },
  { name: "Gujarat", capital: "Gandhinagar", region: "West", totalConstituencies: 182, lokSabhaSeats: 26 },
  { name: "Haryana", capital: "Chandigarh", region: "North", totalConstituencies: 90, lokSabhaSeats: 10 },
  { name: "Himachal Pradesh", capital: "Shimla", region: "North", totalConstituencies: 68, lokSabhaSeats: 4 },
  { name: "Jharkhand", capital: "Ranchi", region: "East", totalConstituencies: 81, lokSabhaSeats: 14 },
  { name: "Karnataka", capital: "Bengaluru", region: "South", totalConstituencies: 224, lokSabhaSeats: 28 },
  { name: "Kerala", capital: "Thiruvananthapuram", region: "South", totalConstituencies: 140, lokSabhaSeats: 20 },
  { name: "Madhya Pradesh", capital: "Bhopal", region: "Central", totalConstituencies: 230, lokSabhaSeats: 29 },
  { name: "Maharashtra", capital: "Mumbai", region: "West", totalConstituencies: 288, lokSabhaSeats: 48 },
  { name: "Manipur", capital: "Imphal", region: "Northeast", totalConstituencies: 60, lokSabhaSeats: 2 },
  { name: "Meghalaya", capital: "Shillong", region: "Northeast", totalConstituencies: 60, lokSabhaSeats: 2 },
  { name: "Mizoram", capital: "Aizawl", region: "Northeast", totalConstituencies: 40, lokSabhaSeats: 1 },
  { name: "Nagaland", capital: "Kohima", region: "Northeast", totalConstituencies: 60, lokSabhaSeats: 1 },
  { name: "Odisha", capital: "Bhubaneswar", region: "East", totalConstituencies: 147, lokSabhaSeats: 21 },
  { name: "Punjab", capital: "Chandigarh", region: "North", totalConstituencies: 117, lokSabhaSeats: 13 },
  { name: "Rajasthan", capital: "Jaipur", region: "North", totalConstituencies: 200, lokSabhaSeats: 25 },
  { name: "Sikkim", capital: "Gangtok", region: "Northeast", totalConstituencies: 32, lokSabhaSeats: 1 },
  { name: "Tamil Nadu", capital: "Chennai", region: "South", totalConstituencies: 234, lokSabhaSeats: 39 },
  { name: "Telangana", capital: "Hyderabad", region: "South", totalConstituencies: 119, lokSabhaSeats: 17 },
  { name: "Tripura", capital: "Agartala", region: "Northeast", totalConstituencies: 60, lokSabhaSeats: 2 },
  { name: "Uttar Pradesh", capital: "Lucknow", region: "North", totalConstituencies: 403, lokSabhaSeats: 80 },
  { name: "Uttarakhand", capital: "Dehradun", region: "North", totalConstituencies: 70, lokSabhaSeats: 5 },
  { name: "West Bengal", capital: "Kolkata", region: "East", totalConstituencies: 294, lokSabhaSeats: 42 },

  { name: "Andaman and Nicobar Islands", type: "Union Territory", capital: "Sri Vijaya Puram", region: "South", totalConstituencies: 0, lokSabhaSeats: 1 },
  { name: "Chandigarh", type: "Union Territory", capital: "Chandigarh", region: "North", totalConstituencies: 0, lokSabhaSeats: 1 },
  { name: "Dadra and Nagar Haveli and Daman and Diu", type: "Union Territory", capital: "Daman", region: "West", totalConstituencies: 0, lokSabhaSeats: 2 },
  { name: "Delhi", type: "Union Territory", capital: "New Delhi", region: "North", totalConstituencies: 70, lokSabhaSeats: 7 },
  { name: "Jammu and Kashmir", type: "Union Territory", capital: "Srinagar (Summer), Jammu (Winter)", region: "North", totalConstituencies: 90, lokSabhaSeats: 5 },
  { name: "Ladakh", type: "Union Territory", capital: "Leh", region: "North", totalConstituencies: 0, lokSabhaSeats: 1 },
  { name: "Lakshadweep", type: "Union Territory", capital: "Kavaratti", region: "South", totalConstituencies: 0, lokSabhaSeats: 1 },
  { name: "Puducherry", type: "Union Territory", capital: "Puducherry", region: "South", totalConstituencies: 30, lokSabhaSeats: 1 }
];

async function seedStates() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI missing in backend .env file");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    for (const state of states) {
      await State.updateOne(
        { name: state.name },
        {
          $set: {
            ...state,
            type: state.type || "State"
          }
        },
        { upsert: true, runValidators: true }
      );
    }

    const count = await State.countDocuments();
    console.log("States and Union Territories seeded successfully!");
    console.log("Total records in database:", count);
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedStates();
