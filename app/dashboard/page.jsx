import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route"
import LogoutButton from "../components/LogoutButton"

export default async function Dashboard() {
    const session = await getServerSession(authOptions)

    const user = session.user

    return(
        <div className="flex flex-col justify-center items-center gap-4 h-screen">
            <span>Welcome Back! {user.name}</span>
            <br />
            <LogoutButton />
        </div>
    )
}