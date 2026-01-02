require('dotenv').config();
const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require('cors');
const axios = require("axios");

const app = express();
app.use(express.json());
app.use(cors());

const dataPath = path.join(__dirname, "data", "voters.json");
const electionsPath = path.join(__dirname, "data", "elections.json");
const votesPath = path.join(__dirname, "data", "votes.json");

// Helper: Read Data
const readVoters = () => {
  if (!fs.existsSync(dataPath)) return [];
  const data = fs.readFileSync(dataPath);
  return JSON.parse(data);
};

// Helper: Read Elections
const readElections = () => {
  if (!fs.existsSync(electionsPath)) return [];
  const data = fs.readFileSync(electionsPath);
  return JSON.parse(data);
};

// Helper: Read Votes
const readVotes = () => {
  if (!fs.existsSync(votesPath)) return [];
  const data = fs.readFileSync(votesPath);
  return JSON.parse(data);
};

// Helper: Write Data
const writeVoters = (data) => {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

const writeElections = (data) => {
  fs.writeFileSync(electionsPath, JSON.stringify(data, null, 2));
};

const writeVotes = (data) => {
  fs.writeFileSync(votesPath, JSON.stringify(data, null, 2));
};

// Temporary OTP store (memory)
const otpStore = {};

// Send OTP via Fast2SMS
app.post("/send-otp", async (req, res) => {
  const { aadhaar, phone: bodyPhone } = req.body;

  if (!aadhaar) {
    return res.status(400).json({ message: "Aadhaar required" });
  }

  const voters = readVoters();
  const voter = voters.find(v => v.aadhaar === aadhaar);

  if (!voter) {
    return res.status(404).json({ message: "Voter not registered" });
  }

  const phone = bodyPhone || voter.phone;
  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[aadhaar] = otp;

  try {
    // Fast2SMS API Integration
    await axios.get("https://www.fast2sms.com/dev/bulkV2", {
      headers: {
        authorization: process.env.FAST2SMS_API_KEY
      },
      params: {
        route: "otp",
        variables_values: otp,
        numbers: phone
      }
    });

    console.log(`OTP ${otp} sent to ${phone} for Aadhaar ${aadhaar}`);
    res.json({ message: "OTP sent successfully via SMS", otp });
  } catch (err) {
    const errorMsg = err.response ? err.response.data : err.message;
    console.error("Fast2SMS Error:", errorMsg);
    // Fallback log for development if API key is missing
    console.log("FALLBACK OTP (Console):", otp);
    res.status(500).json({
      message: "OTP sending failed. Check server console.",
      otp: otp,
      error: errorMsg
    });
  }
});

// Verify OTP
app.post("/verify-otp", (req, res) => {
  const { aadhaar, otp } = req.body;

  if (!aadhaar || !otp) {
    return res.status(400).json({ message: "Aadhaar and OTP required" });
  }

  if (otpStore[aadhaar] == otp) {
    delete otpStore[aadhaar];
    return res.json({ message: "OTP verified successfully" });
  } else {
    return res.status(401).json({ message: "Invalid OTP" });
  }
});


// -- ROUTES --

app.get("/", (req, res) => {
  res.send("E-Voting Server (No Database)");
});

// Verify Aadhaar (Login)
app.post("/verify-aadhaar", (req, res) => {
  const { aadhaar } = req.body;

  if (!aadhaar || aadhaar.length !== 12) {
    return res.status(400).json({ message: "Invalid Aadhaar number" });
  }

  const voters = readVoters();
  const voter = voters.find(v => v.aadhaar === aadhaar);

  if (!voter) {
    return res.status(404).json({ message: "Aadhaar not registered" });
  }

  if (voter.hasVoted) {
    return res.status(403).json({ message: "Already voted" });
  }

  res.json({
    message: "Aadhaar verified",
    token: "aadhaar-session-" + Date.now(),
    user: { name: voter.name, phone: voter.phone, aadhaar: voter.aadhaar }
  });
});

// Register Voter
app.post("/register-voter", (req, res) => {
  const { aadhaar, name, phone } = req.body;

  if (!aadhaar || aadhaar.length !== 12) {
    return res.status(400).json({ message: "Invalid Aadhaar number (must be 12 digits)" });
  }

  const voters = readVoters();
  const exists = voters.find(v => v.aadhaar === aadhaar);
  if (exists) {
    return res.status(409).json({ message: "Aadhaar already exists" });
  }

  voters.push({ aadhaar, name, phone, hasVoted: false });
  writeVoters(voters);
  res.json({ message: "Voter registered successfully" });
});

// Get Elections
app.get("/api/elections", (req, res) => {
  res.json(readElections());
});

// Cast Vote
app.post("/cast-vote", (req, res) => {
  const { aadhaar, candidate } = req.body;

  if (!aadhaar || !candidate) {
    return res.status(400).json({ message: "Aadhaar and candidate required" });
  }

  const voters = readVoters();
  const voterIndex = voters.findIndex(v => v.aadhaar === aadhaar);

  if (voterIndex === -1) {
    return res.status(404).json({ message: "Voter not found" });
  }

  if (voters[voterIndex].hasVoted) {
    return res.status(403).json({ message: "You have already voted" });
  }

  // Save vote
  const votes = readVotes();
  votes.push({
    aadhaar,
    candidate,
    time: new Date().toISOString()
  });
  writeVotes(votes);

  // Mark voter as voted
  voters[voterIndex].hasVoted = true;
  writeVoters(voters);

  res.json({ message: "Vote cast successfully" });
});

// View Results
app.get("/results", (req, res) => {
  const votes = readVotes();
  const result = {};

  votes.forEach(v => {
    result[v.candidate] = (result[v.candidate] || 0) + 1;
  });

  res.json(result);
});

// Get voters (Debug)
app.get("/voters", (req, res) => {
  res.json(readVoters());
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} (NO DATABASE)`);
});
