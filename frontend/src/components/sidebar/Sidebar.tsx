import { NavLink } from "react-router";

import "./Sidebar.css";

import type { CurrentUser } from "../../types/auth";

interface SidebarProps {
    user: CurrentUser | null;
}

function Sidebar({ user }: SidebarProps) {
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
                    className="custom-blue-bg-color rounded py-3 px-3 w-100 border-0 text-center d-flex flex-row justify-content-center align-items-center gap-4"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                >
                    <i
                        className="bi bi-person-circle"
                        style={{
                            fontSize: "40px",
                            lineHeight: 1,
                            flexShrink: 0,
                        }}
                    ></i>

                    <h4 className="m-0 fw-normal">
                        {user
                            ? `${user.first_name} ${user.last_name}`.trim() || user.username
                            : "Гость"}
                    </h4>

                </button>

                <ul className="dropdown-menu w-100 shadow border-0 mb-2">

                    <li>
                        <button className="dropdown-item py-2" type="button">
                            <i className="bi bi-person me-2"></i>
                            Профиль
                        </button>
                    </li>

                    <li>
                        <button className="dropdown-item py-2" type="button">
                            <i className="bi bi-gear me-2"></i>
                            Настройки
                        </button>
                    </li>

                    <li><hr className="dropdown-divider" /></li>

                    <li>
                        <button
                            className="dropdown-item py-2 text-danger"
                            type="button"
                        >
                            <i className="bi bi-box-arrow-right me-2"></i>
                            Выйти
                        </button>
                    </li>

                </ul>

            </div>
        </div>
    );
}

export default Sidebar;