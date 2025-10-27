"use server"

import bcrypt from "bcryptjs"
import pool from "./database"
import { redirect } from "next/navigation"

export async function storeUser(formData) {
  const username = formData.get("username")

  const email = formData.get("email")

  const password = bcrypt.hashSync(formData.get("password"))

  const connection = await pool.getConnection()

  await pool.execute(
    "insert into users (username, email, password) values (?, ?, ?)",
    [username, email, password]
  )

  connection.release()

  redirect("/login")
}

export async function getUserByEmail(email) {
  const connection = await pool.getConnection()

  const [users] = await pool.execute(
    "select * from users where email = ? limit 1",
    [email]
  )

  connection.release()

  if (!users.length) return null

  return users[0]
}