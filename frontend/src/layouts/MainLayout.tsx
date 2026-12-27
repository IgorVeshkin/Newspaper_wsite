import { Outlet, useNavigate } from "react-router";
import Sidebar from "../components/sidebar/Sidebar";

import { useEffect, useState } from "react";
import { getCurrentUser, isAuthenticated } from "../api/auth";

import type { CurrentUser } from "../types/auth";

import { logout } from "../api/auth";


function MainLayout() {

    const [user, setUser] = useState<CurrentUser | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!isAuthenticated()) return;

        const fetchUser = async () => {
            try {
                const currentUser = await getCurrentUser();
                setUser(currentUser);
            } catch (error) {
                console.error("Failed to fetch current user:", error);
            }
        };

        fetchUser();
    }, []);


    const handleLogout = () => {

        logout();
        setUser(null);
        navigate("/", { replace: true });

    }


    return (
        <section className="d-flex flex-row min-vh-100 align-items-stretch">

            <Sidebar 
                user={user}
                handleLogout={handleLogout}
            />

            <main
                className="right-main px-5 py-4 flex-grow-1 d-flex flex-column"
                style={{
                    backgroundColor: "#F8F8FB",
                    minHeight: "100vh",
                    flex: "1 1 auto",
                    minWidth: 0,
                }}
            >
                <Outlet context={{ user }} />
            </main>

        </section>
    );
}

export default MainLayout;