import { Outlet } from "react-router";
import Sidebar from "../components/sidebar/Sidebar";

import { useEffect, useState } from "react";
import { getCurrentUser, isAuthenticated } from "../api/auth";

import type { CurrentUser } from "../types/auth";


function MainLayout() {

    const [user, setUser] = useState<CurrentUser | null>(null);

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


    return (
        <section className="d-flex flex-row min-vh-100">

            <Sidebar 
                user={user}
            />

            <main
                className="right-main px-5 py-4 flex-grow-1 d-flex flex-column"
                style={{
                    backgroundColor: "#F8F8FB",
                    minHeight: "100vh",
                }}
            >
                <Outlet />
            </main>

        </section>
    );
}

export default MainLayout;