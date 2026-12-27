import { NavLink } from "react-router";

import "./Sidebar.css";

import type { CurrentUser } from "../../types/auth";

interface SidebarProps {
    user: CurrentUser | null;
    handleLogout: () => void;
}

function Sidebar({ user, handleLogout }: SidebarProps) {
    return (
        <div className="bg-white sticky-top vh-100 d-flex flex-column">
            <div className="px-3">
                <h2 className="px-3 mt-4">Мокшень Правда</h2>

                <ul id="sidebar-menu" className="list-unstyled d-grid gap-3 pt-4">

                    <li>
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `btn text-start w-100 fw-medium font-size-nav-bar ${
                                    isActive ? "" : ""
                                }`
                            }
                        >
                            <i className="bi bi-house me-2"></i>
                            Главная страница
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/articles"
                            className={({ isActive }) =>
                                `btn text-start w-100 fw-medium font-size-nav-bar ${
                                    isActive ? "" : ""
                                }`
                            }
                        >
                            <i className="bi bi-file-earmark-text me-2"></i>
                            Статьи
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/profile"
                            className={({ isActive }) =>
                                `btn text-start w-100 fw-medium font-size-nav-bar d-flex justify-content-between align-items-center ${
                                    isActive ? "" : ""
                                }`
                            }
                        >
                            <span>
                                <i className="bi bi-person me-2"></i>
                                Личный кабинет
                            </span>
                            <span className="badge bg-secondary-subtle notification-count-text-color rounded-pill">
                                2
                            </span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/dashboard"
                            className={({ isActive }) =>
                                `btn text-start w-100 fw-medium font-size-nav-bar ${
                                    isActive ? "" : ""
                                }`
                            }
                        >
                            <i className="bi bi-grid me-2"></i>
                            Панель управления
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/about"
                            className={({ isActive }) =>
                                `btn text-start w-100 fw-medium font-size-nav-bar ${
                                    isActive ? "" : ""
                                }`
                            }
                        >
                            <i className="bi bi-clipboard2-check me-2"></i>
                            О сайте
                        </NavLink>
                    </li>

                </ul>
            </div>

            <div className="dropup mt-auto mb-4 mx-4">
                <button
                    className="custom-blue-bg-color rounded-3 py-3 px-3 w-100 border-0 d-flex align-items-center gap-3 text-start"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                >
                    {/* Avatar */}
                    <div
                        className="rounded-circle bg-white d-flex align-items-center justify-content-center flex-shrink-0"
                        style={{
                            width: "46px",
                            height: "46px",
                        }}
                    >
                        <i
                            className="bi bi-person-fill"
                            style={{
                                fontSize: "27px",
                                color: "#426B9C",
                            }}
                        />
                    </div>

                    {/* User information */}
                    <div className="flex-grow-1 overflow-hidden">
                        <div className="fw-semibold text-truncate">
                            {user
                                ? `${user.first_name} ${user.last_name}`.trim() || user.username
                                : "Гость"}
                        </div>

                        <small className="text-muted">
                            {user ? "Администратор" : "Не авторизован"}
                        </small>
                    </div>

                    {/* Dropdown icon */}
                    <i className="bi bi-chevron-up small text-secondary"></i>

                </button>

                <ul className="dropdown-menu w-100 shadow border-0 rounded-3 mb-2 py-2">

                    {user ? (
                        <li>
                            <button
                                className="dropdown-item py-2 text-danger"
                                type="button"
                                onClick={handleLogout}
                            >
                                <i className="bi bi-box-arrow-right me-2"></i>
                                Выйти
                            </button>
                        </li>
                    ) : (
                        <li>
                            <NavLink
                                to="/login"
                                className="dropdown-item py-2"
                            >
                                <i className="bi bi-box-arrow-in-right me-2"></i>
                                Войти
                            </NavLink>
                        </li>
                    )}

                </ul>

            </div>
        </div>
    );
}

export default Sidebar;