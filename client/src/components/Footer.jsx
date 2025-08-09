import { useNavigate } from "react-router";
import { NavLink } from "react-router";
import "./Footer.css";
import { useAuth } from "../store/auth";

export function Footer() {
    const navigate = useNavigate();
    const {userData} = useAuth();
    const uid = userData._id;

    return (
        <footer className="footer">

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} MockMate. All rights reserved.</p>
            </div>
        </footer>
    );
}
