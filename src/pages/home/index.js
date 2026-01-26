import { Header } from '../../components/header'
import { AboutUs } from '../../components/aboutUs'
import { Banner } from '../../components/bannerHome'
import { Footer } from '../../components/footer'
import { QuickAccess } from '../../components/quickAccess'
import { OurHospitals } from '../../components/ourHospitals'
import bannerImage from '../../assets/images/doctorNpatient.jpg'
import seattleGrace from '../../assets/images/seatle-grace.jpg'
import './style.css'

export function Home() {
  const headerButtons = [
    { textBody: 'Login', route: '/login' },
    { textBody: 'Criar Conta', route: '/criarConta' }
  ]

  const hospitals = [
    {
      title: 'Hospital Abílio Mendes',
      description: 'Atendimento 24h',
      icon: '🏥',
      route: '/hospital-central'
    },
    {
      title: 'Seattle Grace',
      description: 'Especialidades médicas',
      image: seattleGrace,
      route: 'https://greysanatomy.fandom.com/wiki/Seattle_Grace_Hospital'
    }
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
            backgroundImage={`url(${bannerImage})`}
          />
        </section>
        <OurHospitals hospitals={hospitals} />
        <AboutUs
          image={bannerImage}
          title="VidaPlus Donec fermentum odio tristique facilisis dictum. Curabitur nec."
          description="Aenean luctus libero ac felis sollicitudin, sed vehicula diam tincidunt. Aliquam est eros, mollis in mattis at, elementum vel nisl. Ut feugiat est id neque lobortis, vitae finibus nibh lacinia. Integer ut augue vel metus egestas scelerisque id et felis. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent semper tortor risus, quis ullamcorper diam vulputate vitae. Sed non rhoncus nulla, quis pulvinar urna. Praesent luctus rutrum sem sit amet consectetur."
          linkText="Saiba mais"
          route="/institucional"
        />
        <QuickAccess cards={cards} />
      </main>
      <Footer />
    </div>
  )
}
