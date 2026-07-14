import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "secret";

export const generateToken = (phoneNumber) => {
  return jwt.sign(
    {
      phoneNumber,
    },
    JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};