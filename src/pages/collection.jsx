import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'

import GameCard from '../components/gamecard/gamecard'

import {
  CatalogSection,
  SectionTitle,
  Toolbar,
  EraTabs,
  EraButton,
  SearchInput,
  GameGrid,
  Feedback,
  MoreLink,
  SourceCredit
} from '../components/gamecatalog/styles'

function Collection() {
  const items = useSelector((state) => state.collection.items)
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')

  const filter = searchParams.get('estado') || 'all'

  const filters = [
    ['all', 'Todos'],
    ['pending', 'Pendientes'],
    ['playing', 'Jugando'],
    ['completed', 'Completados'],
    ['favorites', 'Favoritos']
  ]

  const filteredGames = items.filter((game) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'favorites'
        ? game.favorite
        : game.status === filter)

    const matchesSearch = game.name
      .toLowerCase()
      .includes(search.trim().toLowerCase())

    return matchesFilter && matchesSearch
  })

  return (
    <main>
      <CatalogSection>
        <SectionTitle as="h1">
          Mi colección
        </SectionTitle>

        <Toolbar>
          <EraTabs>
            {filters.map(([value, label]) => (
              <EraButton
                key={value}
                type="button"
                $active={filter === value}
                aria-pressed={filter === value}
                onClick={() =>
                  setSearchParams(
                    value === 'all' ? {} : { estado: value }
                  )
                }
              >
                {label}
              </EraButton>
            ))}
          </EraTabs>

          <SearchInput
            type="search"
            placeholder="Buscar en mi colección..."
            aria-label="Buscar en mi colección"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </Toolbar>

        {items.length === 0 ? (
          <Feedback>
            Tu colección está vacía.

            <MoreLink to="/explorar">
              Explorar videojuegos
            </MoreLink>
          </Feedback>
        ) : filteredGames.length === 0 ? (
          <Feedback>
            No hay videojuegos con estos filtros.
          </Feedback>
        ) : (
          <GameGrid>
            {filteredGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                showRemove
              />
            ))}
          </GameGrid>
        )}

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

export default Collection