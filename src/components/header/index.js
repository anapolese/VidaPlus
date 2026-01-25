import { Link } from 'react-router-dom'
import { Button } from '../button'
import './style.css'

export function Header({ buttons = []}) {
    const menuItems = [
        { label: 'Início', path: '/' },
        { label: 'Institucional', path: '/institucional' },
        { label: 'Contato', path: '/contato' }
    ]

    const renderMenuItems = () => {
        return menuItems.map((item) => (
            <li key={item.path} className="menu-item">
                <Link to={item.path}>{item.label}</Link>
            </li>
        ))
    }

    const renderButtons = () => {
        return buttons.map((button) => (
            <Button 
                key={button.route} 
                textBody={button.textBody} 
                route={button.route} 
                className="button"
            />
        ))
    }

    return (
        <header className="main-header">
            <div className="header-wrapper">
                <h1 className="brand-title">
                    <Link to="/">VidaPlus</Link>
                </h1>
                <nav className="navigation">
                    <ul className="menu-list">
                        {renderMenuItems()}
                    </ul>
                </nav>
                <div className="button-group">
                    {renderButtons()}
                </div>
            </div>
        </header>
    )
}