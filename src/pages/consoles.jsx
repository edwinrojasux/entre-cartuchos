import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Gamepad2, ChevronRight } from 'lucide-react'
import styled from 'styled-components'

import ConsoleGrid from '../components/consolegrid/consolegrid'
import useCatalogOptions from '../hooks/useCatalogOptions'

import {
  CatalogSection,
  SectionTitle,
  SearchInput,
  Feedback,
  ActionButton,
  SourceCredit
} from '../components/gamecatalog/styles'

const Directory = styled.section`
  margin-top: 40px;
`

const PlatformGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
  margin-top: 24px;
`

const PlatformCard = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
  }

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.accent};
  }

  span {
    flex: 1;
    font-weight: 600;
  }
`

function Consoles() {
  const { platforms, status, error, retry } = useCatalogOptions()
  const [search, setSearch] = useState('')

  const filteredPlatforms = platforms
    .filter((platform) =>
      platform.name.toLowerCase().includes(search.trim().toLowerCase())
    )
    .sort((a, b) => a.name.localeCompare(b.name))

  return (
    <main>
      <CatalogSection>
        <ConsoleGrid />

        <Directory>
          <SectionTitle>
            Todas las plataformas
          </SectionTitle>

          <SearchInput
            type="search"
            placeholder="Buscar consola o plataforma..."
            aria-label="Buscar plataforma"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {status === 'loading' && (
            <Feedback role="status">
              Cargando plataformas...
            </Feedback>
          )}

          {status === 'failed' && (
            <Feedback role="alert">
              {error}

              <ActionButton onClick={retry}>
                Reintentar
              </ActionButton>
            </Feedback>
          )}

          {status === 'succeeded' && (
            filteredPlatforms.length > 0 ? (
              <PlatformGrid>
                {filteredPlatforms.map((platform) => (
                  <PlatformCard
                    key={platform.id}
                    to={`/explorar?platforms=${platform.id}`}
                  >
                    <Gamepad2 size={24} />
                    <span>{platform.name}</span>
                    <ChevronRight size={18} />
                  </PlatformCard>
                ))}
              </PlatformGrid>
            ) : (
              <Feedback>
                No encontramos plataformas.
              </Feedback>
            )
          )}
        </Directory>

        <SourceCredit>
          Datos proporcionados por{' '}
          <a href="https://rawg.io/" target="_blank" rel="noreferrer">
            RAWG
          </a>
        </SourceCredit>
      </CatalogSection>
    </main>
  )
}

export default Consoles