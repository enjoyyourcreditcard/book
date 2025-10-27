"use client"

import { signIn } from "next-auth/react"
import { redirect } from "next/navigation"

export default function Login() {
    async function handleLogin(formData) {
        const response = await signIn("credentials", {
            redirect: false,
            email   : formData.get("email"),
            password: formData.get("password")
        })

        if (!response.ok) {
            alert("log in failed")

            return
        }

        redirect("/dashboard")
    }

    return(
        <form action={handleLogin} className="flex flex-col justify-center items-center gap-4 h-screen">
            <input type="email" name="email" id="email" placeholder="email.." />
            <input type="password" name="password" id="password" placeholder="password.." />
            <br />
            <button type="submit">log in</button>
        </form>
    )
}