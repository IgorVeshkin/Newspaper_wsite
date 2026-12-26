import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";

import { login } from "../api/auth";

import "./LoginPage.css";


function LoginPage() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            await login({
                username: username.trim(),
                password,
            });

            navigate("/dashboard");
        } catch {
            setError("Неверный логин или пароль.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="login-page">
            <div className="login-card">
                <div className="login-header">
                    <h1>Мокшень Правда</h1>
                    <p>Вход в панель управления</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="username" className="form-label">
                            Логин
                        </label>

                        <input
                            id="username"
                            type="text"
                            className="form-control"
                            placeholder="Введите логин"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            autoComplete="username"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">
                            Пароль
                        </label>

                        <input
                            id="password"
                            type="password"
                            className="form-control"
                            placeholder="Введите пароль"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Выполняется вход..." : "Войти"}
                    </button>
                </form>
            </div>
        </main>
    );
}

export default LoginPage;