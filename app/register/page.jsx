import { storeUser } from "../lib/actions";

export default function Register() {
    return(
        <form action={storeUser} className="flex flex-col justify-center items-center gap-4 h-screen">
            <input type="text" name="username" id="username" placeholder="username.." />
            <input type="email" name="email" id="email" placeholder="email.." />
            <input type="password" name="password" id="password" placeholder="password.." />
            <br />
            <button type="submit">register</button>
        </form>
    )
}