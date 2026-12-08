import { CloudSun, LayoutDashboard, MapPin, Settings, Heart } from "lucide-react";

function Sidebar({ activePage, onNavigate }) {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <CloudSun size={30} />
                <h2>ATMOS</h2>
            </div>

            <nav className="sidebar-nav">
                <p className="sidebar-label">MENU</p>
                <a 
                    href="#" 
                    className={`sidebar-link ${activePage === "dashboard" ? "active" : ""}`}
                    onClick={(event) => {
                        event.preventDefault();
                        onNavigate("dashboard");
                    }}
                >
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </a>

                <a 
                    href="#" 
                    className={`sidebar-link ${activePage === "locations" ? "active" : ""}`}
                    onClick={(event) => {
                        event.preventDefault();
                        onNavigate("locations");
                    }}
                >
                    <MapPin size={20} />
                    <span>Locations</span>
                </a>

                <a 
                    href="#" 
                    className={`sidebar-link ${activePage === "savedCities" ? "active" : ""}`}
                    onClick={(event) => {
                        event.preventDefault();
                        onNavigate("savedCities");
                    }}
                >
                    <Heart size={20} />
                    <span>Saved Cities</span>
                </a>

                <a 
                    href="#" 
                    className={`sidebar-link ${activePage === "settings" ? "active" : ""}`}
                    onClick={(event) => {
                        event.preventDefault();
                        onNavigate("settings");
                    }}
                >
                    <Settings size={20} />
                    <span>Settings</span>
                </a>
            </nav>
        </aside>
    );
}

export default Sidebar;