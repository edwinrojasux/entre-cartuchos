import styled from 'styled-components'

import Hero from '../components/hero/hero'
import GameCatalog from '../components/gamecatalog/gamecatalog'
import ConsoleGrid from '../components/consolegrid/consolegrid'
import CollectionSummary from '../components/collectionsummary/collectionsummary'

const HomeBottom = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 24px;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.layout.gutter} 40px;

  > section:last-child {
    border-left: 1px solid ${({ theme }) => theme.colors.border};
    padding-left: 24px;
  }

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;

    > section:last-child {
      border-left: none;
      padding-left: 0;
    }
  }
`

function Home() {
  return (
    <main>
      <Hero />

      <GameCatalog compact />

      <HomeBottom>
        <ConsoleGrid compact />
        <CollectionSummary />
      </HomeBottom>
    </main>
  )
}

export default Home