import { useState } from "react";
import { useAuth } from "../../store/auth"
import { useEffect } from "react";
import { NavLink } from "react-router";

export function Profile() {
    const { userData, logout } = useAuth();
    const uid = userData._id;
    const {URL, tokenBearer} = useAuth();
    const [data, setData] = useState({
        username: "",
        email: "",
        phoneNumber: ""
    })

    const getUser = async () => {
        const response = await fetch(`${URL}/public/getuser`, {
            method: 'GET',
            headers: {
                Authorization: tokenBearer
            }
        });
        const datares = await response.json();
        setData(datares);
        console.log(data);
        
    }

    useEffect(() => {
        getUser();
    }, []);

    return <section>
        <div className="profile-container">
            <div className="user-img">
                <img src="https://www.pngmart.com/files/23/Profile-PNG-Photo.png" alt="profile image" />
            </div>
            <div className="user-info">
                <p><b>Username: </b>{data.username}</p><br />
                <p><b>Email: </b>{data.email}</p><br />
                <p><b>Phone: </b>{data.phone}</p><br />
                <span><NavLink to={'/'} onClick={() => { logout() }} className="logout">Logout <i className="fa-solid fa-right-from-bracket"></i></NavLink></span>
            </div>
        </div>
    </section>
}