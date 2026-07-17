import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "secret";

export const generateToken = (email) => {
  return jwt.sign(
    {
      email,
    },
    JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};