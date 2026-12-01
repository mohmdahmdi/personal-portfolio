import { api } from "@/api/api";
import { cookies } from "next/headers";
const jwt = require("jsonwebtoken");

export const cookieName = "USER_SESSION";

export function saveSession(accessToken: string) {
  cookies().set(cookieName, accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });
}

export async function checkSession() {
  const accessToken = cookies().get(cookieName)?.value;
  const secretKey = process.env.JWT_SECRET;

  if (!accessToken || !secretKey) return false;

  try {
    const valid = jwt.verify(accessToken, secretKey);
    return Boolean(valid);
  } catch {
    try {
      await api.post("./login/removeSession");
    } catch {
      // Clearing a bad cookie is best-effort. The gate still stays shut.
    }
    return false;
  }
}