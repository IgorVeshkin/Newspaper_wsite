
import "./AboutPage.css";

function AboutPage() {
    return (
        <div className="about-page">

            <h1 className="mb-4">О сайте</h1>

            {/* Company information */}
            <section className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-4 p-lg-5">
                    <div className="d-flex align-items-center mb-3">
                        <i className="bi bi-newspaper fs-2 text-primary me-3"></i>
                        <h2 className="h4 mb-0">О нашей компании</h2>
                    </div>

                    <p className="text-secondary lh-lg">
                        Добро пожаловать на сайт нашей редакции!
                        Мы — независимое информационное издание,
                        которое стремится предоставлять читателям
                        актуальную, достоверную и объективную информацию
                        о событиях в мире, обществе, технологиях,
                        культуре и других важных сферах жизни.
                    </p>

                    <p className="text-secondary lh-lg mb-0">
                        Наша команда объединяет журналистов,
                        редакторов и авторов, которые ежедневно
                        работают над созданием качественных материалов.
                        Мы ценим открытость, честность и стремимся
                        сделать новости доступными каждому читателю.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-4 p-lg-5">
                    <div className="d-flex align-items-center mb-3">
                        <i className="bi bi-bullseye fs-2 text-primary me-3"></i>
                        <h2 className="h4 mb-0">Наша миссия</h2>
                    </div>

                    <p className="text-secondary lh-lg mb-0">
                        Наша главная цель — оперативно информировать
                        аудиторию о значимых событиях, помогать читателям
                        ориентироваться в современном информационном
                        пространстве и предоставлять качественный контент.
                    </p>
                </div>
            </section>

            {/* Principles */}
            <section className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-4 p-lg-5">
                    <h2 className="h4 mb-4">Наши принципы</h2>

                    <div className="row g-4">
                        <div className="col-md-6">
                            <div className="d-flex gap-3">
                                <i className="bi bi-patch-check fs-3 text-primary"></i>
                                <div>
                                    <h3 className="h6">Достоверность</h3>
                                    <p className="text-secondary mb-0">
                                        Проверяем информацию и стремимся
                                        к точности публикаций.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="d-flex gap-3">
                                <i className="bi bi-eye fs-3 text-primary"></i>
                                <div>
                                    <h3 className="h6">Объективность</h3>
                                    <p className="text-secondary mb-0">
                                        Освещаем события с разных точек зрения.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="d-flex gap-3">
                                <i className="bi bi-chat-dots fs-3 text-primary"></i>
                                <div>
                                    <h3 className="h6">Открытость</h3>
                                    <p className="text-secondary mb-0">
                                        Поддерживаем диалог с читателями.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="d-flex gap-3">
                                <i className="bi bi-star fs-3 text-primary"></i>
                                <div>
                                    <h3 className="h6">Качество</h3>
                                    <p className="text-secondary mb-0">
                                        Уделяем внимание содержанию
                                        и оформлению каждого материала.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contacts */}
            <section className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-4 p-lg-5">
                    <div className="d-flex align-items-center mb-3">
                        <i className="bi bi-envelope-paper fs-2 text-primary me-3"></i>
                        <h2 className="h4 mb-0">Обратная связь</h2>
                    </div>

                    <p className="text-secondary mb-4">
                        Мы всегда открыты для общения с читателями,
                        предложений, вопросов и сотрудничества.
                    </p>

                    <div className="row g-4">
                        <div className="col-md-6">
                            <div className="contact-item">
                                <i className="bi bi-envelope fs-4 text-primary"></i>
                                <div>
                                    <div className="fw-semibold">Электронная почта</div>
                                    <a href="mailto:info@example.com">
                                        info@example.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="contact-item">
                                <i className="bi bi-telephone fs-4 text-primary"></i>
                                <div>
                                    <div className="fw-semibold">Телефон</div>
                                    <a href="tel:+79991234567">
                                        +7 (999) 123-45-67
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <hr className="my-4" />

                    <p className="small text-secondary mb-0">
                        Время работы редакции: понедельник — пятница,
                        09:00–18:00.
                    </p>
                </div>
            </section>

        </div>
    );
}

export default AboutPage;
