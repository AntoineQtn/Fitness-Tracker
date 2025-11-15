import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faClipboardList, faDumbbell, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

export default function Navigation() {
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const isActive = (path: string) => location.pathname === path;

    <Link to="/" className="...">
        <FontAwesomeIcon icon={faDumbbell} className="text-2xl" />
        <span className="hidden sm:inline">Fitness Tracker</span>
    </Link>

    const navLinks = [
        { path: '/', label: <><FontAwesomeIcon icon={faHome} /> Accueil</> },
        { path: '/exercises', label: <><FontAwesomeIcon icon={faClipboardList} /> Exercices</> },
        { path: '/sessions', label: <><FontAwesomeIcon icon={faDumbbell} /> Séances</> },
    ];

    return (
        <nav className="bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link
                        to="/"
                        className="text-white text-xl sm:text-2xl font-bold flex items-center gap-2"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        <FontAwesomeIcon icon={faDumbbell} /><span className="hidden sm:inline">Fitness Tracker</span>
                        <span className="sm:hidden">FT</span>
                    </Link>

                    {/* Menu Desktop */}
                    <div className="hidden md:flex space-x-4">
                        {navLinks.map(link => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                    isActive(link.path)
                                        ? 'bg-blue-900 text-white'
                                        : 'text-blue-100 hover:bg-blue-700 hover:text-white'
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Burger Button Mobile */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-white p-2"
                    >
                        {isMenuOpen ? (
                            <FontAwesomeIcon icon={faTimes} className="w-6 h-6" />
                        ) : (
                            <FontAwesomeIcon icon={faBars} className="w-6 h-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Menu Mobile */}
            {isMenuOpen && (
                <div className="md:hidden bg-blue-700 border-t border-blue-600">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navLinks.map(link => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className={`block px-3 py-2 rounded-md text-base font-medium ${
                                    isActive(link.path)
                                        ? 'bg-blue-900 text-white'
                                        : 'text-blue-100 hover:bg-blue-600'
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}