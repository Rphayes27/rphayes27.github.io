import { Outlet } from "react-router-dom";

import Navigation, { ProtectedLink } from "./Navigation.jsx";
import { assetUrl } from "../helpers.js";

export default function Layout({ requestAccess, openLogin }) {
    const backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.28), rgba(0, 0, 0, 0.28)), url("${assetUrl("img/mainback_nasa.jpg")}")`;

    return (
        <div className="site-shell" style={{ backgroundImage }}>
            <Navigation requestAccess={requestAccess} openLogin={openLogin} />

            <Outlet />

            <footer>
                <p>The Threat of Extinction</p>

                <p>
                    <ProtectedLink to="/contact" requestAccess={requestAccess}>
                        Contact Us
                    </ProtectedLink>
                </p>
            </footer>
        </div>
    );
}
