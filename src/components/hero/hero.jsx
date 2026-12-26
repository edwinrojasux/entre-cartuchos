import { ChevronRight } from 'lucide-react'

import {
  HeroSection,
  HeroContent,
  HeroTitle,
  HeroDescription,
  HeroActions,
  HeroLink
} from './styles'

function Hero() {
  return (
    <HeroSection aria-labelledby="hero-title">
      <HeroContent>
        <HeroTitle id="hero-title">
          De los clásicos a los nuevos mundos.
        </HeroTitle>

        <HeroDescription>
          Explora la historia de los videojuegos y crea tu colección.
        </HeroDescription>

        <HeroActions>
          <HeroLink to="/explorar" $primary>
            Explorar juegos
            <ChevronRight size={22} />
          </HeroLink>

          <HeroLink to="/coleccion">
            Mi colección
            <ChevronRight size={22} />
          </HeroLink>
        </HeroActions>
      </HeroContent>
    </HeroSection>
  )
}

export default Hero