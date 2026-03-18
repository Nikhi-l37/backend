import api from "../api/axios";
import { setAccessToken } from "../api/axios";

const logout = async () => {

    await api.post("/auth/logout");

    setAccessToken("");

    alert("Logged out");

};


export default function Logout() {

    return (
        <div>
            <h2>Logout</h2>
            <button onClick={logout}>Logout</button>
        </div>
    );      

}

