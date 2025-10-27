import { getUserByEmail } from "@/app/lib/actions"
import { compare } from "bcryptjs"
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions = {
    pages: {
        signIn: "/login"
    },
    providers: [
        CredentialsProvider({
            async authorize(credentials, req) {
                const email = credentials.email

                const password = credentials.password

                const user = await getUserByEmail(email)

                if (!user) return null

                const isValid = await compare(password, user.password)

                if (!isValid) return null

                return {
                    id      : user.id,
                    name    : user.username,
                    email   : user.email,
                    role    : user.role
                }
            }
        })
    ],
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }