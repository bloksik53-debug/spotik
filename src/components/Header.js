import { useState } from 'react';
import './Header.css';

function Header() {
    const currentTime = new Date().toLocaleTimeString();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Добавляем объявление переменной webSiteTitle
    const webSiteTitle = "Мой сайт";

    function handleLoginClick() {
        setIsLoggedIn(!isLoggedIn);
    }

    return (
        <header className="header">
            <a className="logo">{webSiteTitle}</a>
            <p className="timeP">{currentTime}</p>
            <button className="login-btn" onClick={handleLoginClick}>
                {isLoggedIn ? 'Выйти' : 'Войти'}
            </button>
        </header>
    );
}

export default Header;