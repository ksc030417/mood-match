const pool = require("../db/moodMatchDB");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// 회원가입
exports.joinUser = async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const { loginId, password } = req.body;
    const [rows] = await conn.query(
      "SELECT * FROM user WHERE login_id = ? FOR UPDATE",
      [loginId]
    );

    if (rows.length > 0) {
      throw new Error("이미 존재하는 ID 입니다.");
    }

    const salt = crypto.randomBytes(16).toString("base64");
    const hashedPassword = crypto
      .pbkdf2Sync(password, salt, 10000, 16, "sha512")
      .toString("base64");

    await conn.query(
      "INSERT INTO user (login_id, password, salt) VALUES (?, ?, ?)",
      [loginId, hashedPassword, salt]
    );

    await conn.commit();
    return res.status(201).json({
      JoinSuccess: true,
      message: `${loginId} 님 회원가입을 축하드립니다.`,
    });
  } catch (error) {
    await conn.rollback();
    console.error(error);
    return res.status(400).json({
      JoinSuccess: false,
      message: error.message || "회원가입 중 오류 발생",
    });
  } finally {
    conn.release();
  }
};

// 로그인
exports.loginUser = async (req, res) => {
  try {
    const { loginId, password } = req.body;
    const [users] = await pool.query(
      `SELECT user_id AS userId, login_id AS loginId, password AS hashedPassword, salt 
      FROM user WHERE login_id = ?`,
      [loginId]
    );

    if (users.length === 0) {
      return res.status(400).json({
        loginSuccess: false,
        message: "존재하지 않는 ID 입니다.",
      });
    }

    const { userId, hashedPassword, salt } = users[0];
    const inputPassword = crypto
      .pbkdf2Sync(password, salt, 10000, 16, "sha512")
      .toString("base64");

    if (inputPassword !== hashedPassword) {
      return res.status(401).json({
        pwSuccess: false,
        message: "비밀번호가 일치하지 않습니다.",
      });
    }

    const token = jwt.sign({ userId, loginId }, process.env.JWT_Token, {
      expiresIn: "5h",
      issuer: "KJC",
    });

    return res.status(200).json({
      loginSuccess: true,
      pwSuccess: true,
      userId,
      loginId,
      token,
      message: `${loginId} 님 환영합니다!`,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "서버 내부에 오류 발생",
    });
  }
};

// 로그아웃
exports.logoutUser = async (req, res) => {
  try {
    return res.status(200).json({
      message: "로그아웃 되었습니다!",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "서버 내부에 오류 발생",
    });
  }
};
