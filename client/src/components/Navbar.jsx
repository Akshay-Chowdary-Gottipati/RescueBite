import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <h2>RescueBite</h2>
                <span>Save Food. Serve Hope.</span>
            </div>

            {user && (
                <div className="navbar-user">
                    <div className="user-info">
                        <strong>{user.name}</strong>
                        <span className="role-badge">
                            {user.role === "restaurant" ? "Restaurant" : "NGO"}
                        </span>
                    </div>

                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
}

export default Navbar;