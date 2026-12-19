import { NavLink } from "react-router";

import "./Sidebar.css";

function Sidebar() {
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

                    {/* <li>
                        <button
                            className="btn text-start w-100 fw-medium font-size-nav-bar d-flex justify-content-between align-items-center"
                            type="button"
                            data-bs-target="#expandedAreaForArticles"
                            data-bs-toggle="collapse"
                            aria-expanded="false"
                        >
                            <span>
                                <i className="bi bi-file-earmark-text me-2"></i>
                                Статьи
                            </span>
                            <i className="bi bi-chevron-down"></i>
                        </button>

                        <div className="collapse mt-2" id="expandedAreaForArticles">
                            <div className="card card-body">
                                В данном блоке будут отображаться ссылки на последние n статей
                            </div>
                        </div>
                    </li> */}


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

            <div className="mt-auto mb-4 custom-blue-bg-color rounded py-3 mx-4 text-center d-flex flex-row justify-content-center align-items-center gap-4">
                <div
                    className="rounded-circle"
                    style={{
                        width: "40px",
                        height: "40px",
                        flexShrink: 0,
                        backgroundColor: "#DFDFDF",
                    }}
                />

                <h4 className="m-0 fw-normal">Вешкин И.И.</h4>
            </div>
        </div>
    );
}

export default Sidebar;