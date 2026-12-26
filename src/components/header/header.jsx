import { useState } from 'react'
import { Search, Menu, X } from 'lucide-react'

import {
  HeaderBar,
  HeaderInner,
  Brand,
  CartridgeMark,
  Navigation,
  NavigationLink,
  SearchLink,
  MenuButton
} from './styles'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { to: '/', label: 'Inicio' },
    { to: '/explorar', label: 'Explorar' },
    { to: '/consolas', label: 'Consolas' },
    { to: '/coleccion', label: 'Mi colección' },
    { to: '/estadisticas', label: 'Estadísticas' }
  ]

  return (
    <HeaderBar>
      <HeaderInner>
        <Brand to="/" onClick={() => setMenuOpen(false)}>
          <CartridgeMark aria-hidden="true" />
          <span>ENTRE CARTUCHOS</span>
        </Brand>

        <Navigation id="main-navigation" $open={menuOpen}
          aria-label="Navegación principal">
          {links.map(({ to, label }) => (
            <NavigationLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavigationLink>
          ))}
        </Navigation>

        <SearchLink
          to="/explorar?buscar=1"
          aria-label="Buscar videojuegos"
          onClick={() => setMenuOpen(false)}
        >
          <Search size={24} />
        </SearchLink>

        <MenuButton
          type="button"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </MenuButton>
      </HeaderInner>
    </HeaderBar>
  )
}

export default Header