import { Outlet } from "react-router";
import Sidebar from "../components/sidebar/Sidebar";

function MainLayout() {
    return (
        <section className="d-flex flex-row min-vh-100">

            <Sidebar />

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