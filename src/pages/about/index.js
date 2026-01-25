import { Header } from '../../components/header/index'
import { Footer } from '../../components/footer/index'
import './style.css'

export function About() {
    const headerButtons = [
        { textBody: 'Login', route: '/login' },
        { textBody: 'Criar Conta', route: '/criarConta' }
    ]

    return (
        <div className="about-page">
                <Header buttons={headerButtons} />
            <main className="about-content">
                <section className="hero-section">
                    <h2>Bem-vindo ao VidaPlus</h2>
                    <p>Sua solução completa para uma vida mais saudável</p>
                </section>
            </main>
            <Footer />
        </div>
    )
}