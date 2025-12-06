const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Email format checker
const isValidEmail = (email) => {
  const re = /^\S+@\S+\.\S+$/;
  return re.test(email);
};

// Strong password checker: 6–16 chars, at least 1 upper, 1 lower, 1 digit, 1 special (@#$%?)
const isStrongPassword = (password) => {
  const re =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%?])[A-Za-z\d@#$%?]{6,16}$/;
  return re.test(password);
};

// LOGIN – mock: accepts any valid email + strong password
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  // Basic presence validation
  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required" });
  }

  // Email format validation
  if (!isValidEmail(email)) {
    return res
      .status(400)
      .json({ message: "Please enter a valid email address" });
  }

  // Strong password validation
  if (!isStrongPassword(password)) {
    return res.status(400).json({
      message:
        "Password must be 6–16 chars and include uppercase, lowercase, number & @#$%?",
    });
  }

  // Mock success (no real DB)
  const mockToken = "login-" + Math.random().toString(36).slice(2);

  return res.status(200).json({
    message: "Login successful",
    user: { email },
    token: mockToken,
  });
});

// SIGNUP – mock: same validation, accepts any valid signup
app.post("/api/signup", (req, res) => {
  const { email, password, fullName } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required" });
  }

  if (!isValidEmail(email)) {
    return res
      .status(400)
      .json({ message: "Please enter a valid email address" });
  }

  if (!isStrongPassword(password)) {
    return res.status(400).json({
      message:
        "Password must be 6–16 chars and include uppercase, lowercase, number & @#$%?",
    });
  }

  const mockToken = "signup-" + Math.random().toString(36).slice(2);

  return res.status(201).json({
    message: "Signup successful",
    user: {
      email,
      fullName: fullName || "New User",
    },
    token: mockToken,
  });
});

app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
