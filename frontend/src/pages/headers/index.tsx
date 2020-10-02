import React from "react";

export function Header() {
    return (
        <nav className="h-120 py-4 bg-blue-500 flex justify-center">
            <a href="/">
                <img className="h-10" src="/logo-mansion.png" alt="Logo" />
            </a>
        </nav>
    );
}
