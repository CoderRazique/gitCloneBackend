import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { MongoClient, ObjectId } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGODB_URI;
let client;

// ✅ MongoDB Connection (Singleton)
async function connectClient() {
  if (!client) {
    client = new MongoClient(uri);
    await client.connect();
    console.log("MongoDB connected");
  }
}

// ================== GET ALL USERS ==================
const getAllUsers = async (req, res) => {
  try {
    await connectClient();

    const users = await client
      .db("githubclone")
      .collection("users")
      .find()
      .toArray();

    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================== SIGNUP ==================
const signup = async (req, res) => {
  const { username, password, email } = req.body;

  if (!username || !password || !email) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    await connectClient();

    const usersCollection = client.db("githubclone").collection("users");

    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await usersCollection.insertOne({
      username,
      email,
      password: hashedPassword,
      repositories: [],
      followedUsers: [],
      starRepo: [],
    });

    const token = jwt.sign(
      { id: result.insertedId },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1h" },
    );

    res.status(201).json({
      message: "Signup success",
      token,
      userId: result.insertedId,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================== LOGIN ==================
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    await connectClient();

    const usersCollection = client.db("githubclone").collection("users");

    const user = await usersCollection.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1h",
    });

    res.json({ token, userId: user._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================== GET USER PROFILE ==================
const getUserProfile = async (req, res) => {
  try {
    await connectClient();

    const user = await client
      .db("githubclone")
      .collection("users")
      .findOne({ _id: new ObjectId(req.params.id) });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================== UPDATE PROFILE ==================
const updateUserProfile = async (req, res) => {
  try {
    await connectClient();

    const result = await client
      .db("githubclone")
      .collection("users")
      .updateOne({ _id: new ObjectId(req.params.id) }, { $set: req.body });

    res.json({
      message: "Profile updated successfully",
      result,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================== DELETE PROFILE ==================
const deleteUserProfile = async (req, res) => {
  try {
    await connectClient();

    await client
      .db("githubclone")
      .collection("users")
      .deleteOne({ _id: new ObjectId(req.params.id) });

    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================== EXPORT ==================
export default {
  getAllUsers,
  signup,
  login,
  getUserProfile,
  updateUserProfile,
  deleteUserProfile,
};
