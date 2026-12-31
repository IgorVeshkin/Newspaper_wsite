function LoadingSpinner() {

    return <div className="d-flex justify-content-center align-items-center flex-grow-1">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Загрузка...</span>
                </div>
            </div>;
}

export default LoadingSpinner;