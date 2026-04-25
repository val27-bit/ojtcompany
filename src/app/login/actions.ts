"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const AUTH_COOKIE_NAME = "is_authenticated";
const HARDCODED_USERNAME = process.env.LOGIN_USERNAME;
const HARDCODED_PASSWORD = process.env.LOGIN_PASSWORD;

export async function login(formData: FormData) {
  const username = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (username !== HARDCODED_USERNAME || password !== HARDCODED_PASSWORD) {
    redirect("/login?error=1");
  }

  const cookieStore = await cookies();
  cookieStore.set({
    name: AUTH_COOKIE_NAME,
    value: "true",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  redirect("/");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.set({
    name: AUTH_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  redirect("/login");
}

