import {useEffect, useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faMoon, faSun} from "@fortawesome/free-solid-svg-icons";
import style from "./ThemeToggle.module.css";

export default function ThemeToggle() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            setIsDark(true);
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    }, []);

    const toggleTheme = () => {
        if(isDark) {
            document.documentElement.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
            setIsDark(false)
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
            setIsDark(true)
        }
    };

    return(
        <button
            onClick={toggleTheme}
            className={style.themeToggleButton}
            aria-label="Toggle website theme"
        >
            <FontAwesomeIcon
                icon={isDark ? faSun : faMoon}
                style={{color: isDark ? "var(--yellow)" : "var(--text-subtext)"}}
            />
        </button>
    )
}