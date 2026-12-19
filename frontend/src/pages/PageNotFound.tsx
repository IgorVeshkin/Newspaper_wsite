import { Link } from "react-router";

function PageNotFound() {
    return (
        <div className="d-flex flex-column justify-content-center align-items-center text-center flex-grow-1">

            <h1 className="display-1 fw-bold">404</h1>

            <h2>Страница не найдена</h2>

            <p className="text-secondary">
                К сожалению, запрашиваемая страница не существует.
            </p>

            <Link to="/" className="btn btn-primary mt-3">
                <i className="bi bi-house me-2"></i>
                Вернуться на главную
            </Link>

        </div>
    );
}

export default PageNotFound;