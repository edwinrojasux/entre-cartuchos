import { useSelector } from 'react-redux'
import styled from 'styled-components'

import CollectionSummary from '../components/collectionsummary/collectionsummary'
import { getCollectionStats } from '../utils/collectionUtils'

import {
  CatalogSection,
  SectionTitle,
  MoreLink,
  SourceCredit
} from '../components/gamecatalog/styles'

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 28px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`

const Panel = styled.section`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 24px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};

  h2 {
    font-size: 20px;
  }
`

const Metric = styled.strong`
  font-size: 38px;
  color: ${({ theme }) => theme.colors.accent};
`

const MetricRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: ${({ theme }) => theme.colors.muted};

  strong {
    color: ${({ theme }) => theme.colors.text};
  }
`

const Progress = styled.progress`
  width: 100%;
  height: 12px;
  accent-color: ${({ theme }) => theme.colors.accent};
`

function Statistics() {
  const items = useSelector((state) => state.collection.items)
  const stats = getCollectionStats(items)

  return (
    <main>
      <CatalogSection>
        <SectionTitle as="h1">
          Estadísticas
        </SectionTitle>

        <CollectionSummary heading="Estado de la colección" />

        <DashboardGrid>
          <Panel>
            <h2>Mi biblioteca</h2>

            <Metric>{stats.total}</Metric>
            <p>Videojuegos guardados</p>

            <MetricRow>
              <span>Favoritos</span>
              <strong>{stats.favorites}</strong>
            </MetricRow>

            <MoreLink to="/coleccion">
              Ver mi colección
            </MoreLink>
          </Panel>

          <Panel>
            <h2>Progreso</h2>

            <Metric>{stats.completionRate}%</Metric>

            <Progress
              value={stats.completionRate}
              max={100}
              aria-label="Porcentaje de juegos completados"
            />

            <p>
              {stats.completed} de {stats.total} juegos completados
            </p>
          </Panel>

          <Panel>
            <h2>Retro vs. modernos</h2>

            <MetricRow>
              <span>Retro</span>
              <strong>{stats.retro}</strong>
            </MetricRow>

            <Progress
              value={stats.retro}
              max={Math.max(stats.total, 1)}
              aria-label="Proporción de juegos retro"
            />

            <MetricRow>
              <span>Modernos</span>
              <strong>{stats.modern}</strong>
            </MetricRow>

            <Progress
              value={stats.modern}
              max={Math.max(stats.total, 1)}
              aria-label="Proporción de juegos modernos"
            />

            <MetricRow>
              <span>Sin fecha</span>
              <strong>{stats.unknown}</strong>
            </MetricRow>
          </Panel>
        </DashboardGrid>

        <SourceCredit>
          Datos de videojuegos proporcionados por{' '}
          <a href="https://rawg.io/" target="_blank" rel="noreferrer">
            RAWG
          </a>
        </SourceCredit>
      </CatalogSection>
    </main>
  )
}

export default Statistics