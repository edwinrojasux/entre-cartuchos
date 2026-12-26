import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'

import GameCard from '../gamecard/gamecard'
import useGames from '../../hooks/useGames'
import useCatalogOptions from '../../hooks/useCatalogOptions'
import { getDateRange, RETRO_LAST_YEAR } from '../../utils/gameUtils'

import {
  CatalogSection,
  SectionTitle,
  Toolbar,
  EraTabs,
  EraButton,
  Filters,
  FilterSelect,
  SearchForm,
  SearchInput,
  ActionButton,
  Feedback,
  GameGrid,
  CatalogFooter,
  MoreLink,
  SourceCredit
} from './styles'

function GameCatalog({ compact = false }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchRef = useRef(null)

  const era = searchParams.get('era') || 'all'
  const genres = searchParams.get('genres') || ''
  const platforms = searchParams.get('platforms') || ''
  const year = searchParams.get('year') || ''
  const search = searchParams.get('search') || ''
  const focusSearch = searchParams.get('buscar') === '1'

  const requestedPage = Number(searchParams.get('page') || 1)
  const page = compact || !Number.isSafeInteger(requestedPage)
    ? 1
    : Math.max(1, requestedPage)

  const options = useCatalogOptions()

  const {
    items,
    status,
    error,
    hasNext,
    hasPrevious,
    retry
  } = useGames({
    search,
    genres,
    platforms,
    dates: getDateRange(era, year),
    page,
    pageSize: compact ? 4 : 12
  })

  useEffect(() => {
    if (focusSearch) searchRef.current?.focus()
  }, [focusSearch])

  const setFilters = (changes) => {
    const next = new URLSearchParams(searchParams)

    Object.entries(changes).forEach(([key, value]) => {
      if (value) {
        next.set(key, value)
      } else {
        next.delete(key)
      }
    })

    if (!('page' in changes)) next.delete('page')
    next.delete('buscar')

    setSearchParams(next)
  }

  const handleSearch = (event) => {
    event.preventDefault()

    setFilters({
      search: searchRef.current.value.trim()
    })
  }

  const currentYear = new Date().getFullYear()

  const years = Array.from(
    { length: currentYear - 1950 + 1 },
    (_, index) => currentYear - index
  ).filter((value) => {
    if (era === 'retro') return value <= RETRO_LAST_YEAR
    if (era === 'modern') return value > RETRO_LAST_YEAR
    return true
  })

  const moreParams = new URLSearchParams(searchParams)
  moreParams.delete('page')
  moreParams.delete('buscar')

  return (
    <CatalogSection aria-labelledby="catalog-title">
      <SectionTitle
        as={compact ? 'h2' : 'h1'}
        id="catalog-title"
      >
        {compact ? 'Descubre videojuegos' : 'Explorar videojuegos'}
      </SectionTitle>

      {!compact && (
        <SearchForm onSubmit={handleSearch}>
          <SearchInput
            key={search}
            ref={searchRef}
            type="search"
            defaultValue={search}
            placeholder="Busca tu videojuego favorito..."
            aria-label="Buscar videojuego"
          />

          <ActionButton type="submit">
            <Search size={18} />
            Buscar
          </ActionButton>
        </SearchForm>
      )}

      <Toolbar>
        <EraTabs>
          {[
            ['all', 'Todos'],
            ['retro', 'Retro'],
            ['modern', 'Modernos']
          ].map(([value, label]) => (
            <EraButton
              key={value}
              type="button"
              $active={era === value}
              aria-pressed={era === value}
              onClick={() => setFilters({
                era: value === 'all' ? '' : value,
                year: ''
              })}
            >
              {label}
            </EraButton>
          ))}
        </EraTabs>

        <Filters>
          <FilterSelect
            aria-label="Género"
            value={genres}
            disabled={options.status !== 'succeeded'}
            onChange={(event) =>
              setFilters({ genres: event.target.value })
            }
          >
            <option value="">Género</option>

            {options.genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            aria-label="Plataforma"
            value={platforms}
            disabled={options.status !== 'succeeded'}
            onChange={(event) =>
              setFilters({ platforms: event.target.value })
            }
          >
            <option value="">Plataforma</option>

            {platforms.includes(',') && (
              <option value={platforms}>Varias plataformas</option>
            )}

            {options.platforms.map((platform) => (
              <option key={platform.id} value={platform.id}>
                {platform.name}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            aria-label="Año"
            value={year}
            onChange={(event) =>
              setFilters({ year: event.target.value })
            }
          >
            <option value="">Año</option>

            {years.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </FilterSelect>
        </Filters>
      </Toolbar>

      {options.status === 'failed' && (
        <Feedback role="alert">
          {options.error}

          <ActionButton onClick={options.retry}>
            Reintentar filtros
          </ActionButton>
        </Feedback>
      )}

      {(status === 'idle' || status === 'loading') && (
        <Feedback role="status">
          Cargando videojuegos...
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
        items.length > 0 ? (
          <GameGrid>
            {items.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </GameGrid>
        ) : (
          <Feedback>No encontramos videojuegos.</Feedback>
        )
      )}

      <CatalogFooter>
        {compact ? (
          <MoreLink to={`/explorar?${moreParams}`}>
            Ver todos los videojuegos
            <ChevronRight size={18} />
          </MoreLink>
        ) : (
          status === 'succeeded' && items.length > 0 && (
            <>
              <ActionButton
                disabled={!hasPrevious}
                onClick={() => setFilters({ page: page - 1 })}
              >
                <ChevronLeft size={18} />
                Anterior
              </ActionButton>

              <span>Página {page}</span>

              <ActionButton
                disabled={!hasNext}
                onClick={() => setFilters({ page: page + 1 })}
              >
                Siguiente
                <ChevronRight size={18} />
              </ActionButton>
            </>
          )
        )}
      </CatalogFooter>

      <SourceCredit>
        Datos proporcionados por{' '}
        <a href="https://rawg.io/" target="_blank" rel="noreferrer">
          RAWG
        </a>
      </SourceCredit>
    </CatalogSection>
  )
}

export default GameCatalog