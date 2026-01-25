import { Header } from '../../components/header/index'
import { Banner } from '../../components/bannerHome/index'
import { Card } from '../../components/card/index'
import { Footer } from '../../components/footer/index'
import './style.css'

export function Home() {
    const headerButtons = [
        { textBody: 'Login', route: '/login' },
        { textBody: 'Criar Conta', route: '/criarConta' }
    ]

    const cards = [
        {
            title: 'Portal do Paciente',
            icon: '👤',
            route: '/login-paciente'
        },
        {
            title: 'Portal do Médico',
            icon: '🧑‍⚕️',
            route: '/login-funcionario'
        },
        {
            title: 'Portal do Administrador',
            icon: '🧑‍💼',
            route: '/login-funcionario'
        }
    ]

    return (
        <div className="home-page">
                <Header buttons={headerButtons} />
            <main>
                <section>
                <Banner 
                title="VidaPlus"
                subtitle="Sua solução completa para uma vida mais saudável"
                backgroundImage="/images/banner-home.jpg"
                />
                </section>
            <section className="cards-section">
                <div className="cards-container">
                    {cards.map((card, index) => (
                        <Card 
                            key={index}
                            title={card.title}
                            description={card.description}
                            icon={card.icon}
                            route={card.route}
                            image={card.image}
                        />
                    ))}
                </div>
            </section>
            </main>
            <Footer />
        </div>
    )
}