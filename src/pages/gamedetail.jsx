import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowLeft, Heart, Star, Plus, Trash2, Gamepad2 } from 'lucide-react'
import styled from 'styled-components'

import useGameDetails from '../hooks/useGameDetails'

import {
  addGame,
  removeGame,
  updateStatus,
  toggleFavorite
} from '../redux/slices/collectionSlice'

import {
  formatRating,
  STATUS_LABELS
} from '../utils/gameUtils'

import {
  CatalogSection,
  SectionTitle,
  Feedback,
  ActionButton,
  MoreLink,
  SourceCredit
} from '../components/gamecatalog/styles'

import {
  ImageFallback,
  FavoriteButton,
  CardActions,
  AddButton,
  StatusSelect,
  RemoveButton
} from '../components/gamecard/styles'

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 24px;
  margin-top: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`

const Cover = styled.div`
  overflow: hidden;
  aspect-ratio: 16 / 9;
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

const DetailPanel = styled.section`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
`

const RatingLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 24px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accent};
`

const InfoList = styled.dl`
  display: grid;
  gap: 12px;
  margin: 0;

  dt {
    font-weight: 700;
    color: ${({ theme }) => theme.colors.accent};
  }

  dd {
    margin: 4px 0 0;
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.5;
  }
`

const Description = styled.section`
  margin-top: 32px;
  padding: 24px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};

  p {
    line-height: 1.8;
    color: ${({ theme }) => theme.colors.muted};
    white-space: pre-line;
  }
`

const formatNames = (items = []) => {
  return (items ?? [])
    .map((item) => item.name)
    .filter(Boolean)
    .join(', ') || 'Sin información'
}

function GameDetail() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { game, status, error, retry } = useGameDetails(id)

  const savedGame = useSelector((state) =>
    state.collection.items.find((item) => String(item.id) === id)
  )

  const favorite = Boolean(savedGame?.favorite)

  return (
    <main>
      <CatalogSection>
        <MoreLink to="/explorar">
          <ArrowLeft size={18} />
          Volver a explorar
        </MoreLink>

        {status === 'loading' && (
          <Feedback role="status">
            Cargando videojuego...
          </Feedback>
        )}

        {status === 'failed' && (
          <Feedback role="alert">
            {error}

            {/^\d+$/.test(id ?? '') && (
              <ActionButton onClick={retry}>
                Reintentar
              </ActionButton>
            )}
          </Feedback>
        )}

        {status === 'succeeded' && game && (
          <>
            <DetailGrid>
              <Cover>
                {game.background_image ? (
                  <img
                    src={game.background_image}
                    alt={`Imagen de ${game.name}`}
                  />
                ) : (
                  <ImageFallback>
                    <Gamepad2 size={64} />
                  </ImageFallback>
                )}
              </Cover>

              <DetailPanel>
                <SectionTitle as="h1">
                  {game.name}
                </SectionTitle>

                <RatingLabel>
                  <Star size={24} fill="currentColor" />
                  {formatRating(game.rating)}
                </RatingLabel>

                <InfoList>
                  <div>
                    <dt>Fecha de lanzamiento</dt>
                    <dd>{game.released || 'Sin información'}</dd>
                  </div>

                  <div>
                    <dt>Plataformas</dt>
                    <dd>
                      {formatNames(
                        (game.platforms ?? []).map(
                          (item) => item.platform
                        ).filter(Boolean)
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt>Géneros</dt>
                    <dd>{formatNames(game.genres)}</dd>
                  </div>

                  <div>
                    <dt>Desarrolladores</dt>
                    <dd>{formatNames(game.developers)}</dd>
                  </div>

                  <div>
                    <dt>Distribuidores</dt>
                    <dd>{formatNames(game.publishers)}</dd>
                  </div>
                </InfoList>

                <CardActions>
                  {savedGame ? (
                    <StatusSelect
                      $status={savedGame.status}
                      value={savedGame.status}
                      aria-label="Estado del videojuego"
                      onChange={(event) =>
                        dispatch(updateStatus({
                          id: game.id,
                          status: event.target.value
                        }))
                      }
                    >
                      {Object.entries(STATUS_LABELS).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </StatusSelect>
                  ) : (
                    <AddButton
                      onClick={() => dispatch(addGame(game))}
                    >
                      <Plus size={18} />
                      Agregar a colección
                    </AddButton>
                  )}

                  <FavoriteButton
                    $active={favorite}
                    aria-pressed={favorite}
                    aria-label="Favorito"
                    onClick={() => dispatch(toggleFavorite(game))}
                  >
                    <Heart
                      size={24}
                      fill={favorite ? 'currentColor' : 'none'}
                    />
                  </FavoriteButton>

                  {savedGame && (
                    <RemoveButton
                      aria-label="Eliminar de mi colección"
                      onClick={() => dispatch(removeGame(game.id))}
                    >
                      <Trash2 size={18} />
                    </RemoveButton>
                  )}
                </CardActions>
              </DetailPanel>
            </DetailGrid>

            <Description>
              <SectionTitle>Acerca del videojuego</SectionTitle>

              <p>
                {game.description_raw || 'Descripción no disponible.'}
              </p>
            </Description>
          </>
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

export default GameDetail