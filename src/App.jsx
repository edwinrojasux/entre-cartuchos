import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import styled from 'styled-components'

import Header from './components/header/header'
import Footer from './components/footer/footer'

import Home from './pages/home'
import Explore from './pages/explore'
import Consoles from './pages/consoles'
import Collection from './pages/collection'
import Statistics from './pages/statistics'
import GameDetail from './pages/gamedetail'

import {
  CatalogSection,
  SectionTitle,
  Feedback,
  MoreLink
} from './components/gamecatalog/styles'

const AppLayout = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
`

const PageBody = styled.div`
  flex: 1;
  min-width: 0;
`

function NotFound() {
  return (
    <main>
      <CatalogSection>
        <SectionTitle as="h1">
          Página no encontrada
        </SectionTitle>

        <Feedback>
          <MoreLink to="/">
            Regresar al inicio
          </MoreLink>
        </Feedback>
      </CatalogSection>
    </main>
  )
}

function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <AppLayout>
      <Header />

      <PageBody>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explorar" element={<Explore />} />
          <Route path="/consolas" element={<Consoles />} />
          <Route path="/coleccion" element={<Collection />} />
          <Route path="/estadisticas" element={<Statistics />} />
          <Route path="/juego/:id" element={<GameDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageBody>

      <Footer />
    </AppLayout>
  )
}

export default App