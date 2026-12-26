import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Gamepad2, Heart, Star, Plus, Trash2 } from 'lucide-react'

import {
  addGame,
  removeGame,
  updateStatus,
  toggleFavorite
} from '../../redux/slices/collectionSlice'

import {
  getReleaseYear,
  formatPlatforms,
  formatRating,
  STATUS_LABELS
} from '../../utils/gameUtils'

import {
  Card,
  CoverLink,
  CoverImage,
  ImageFallback,
  CardBody,
  CardHeader,
  TitleLink,
  CardMeta,
  Rating,
  FavoriteButton,
  CardActions,
  AddButton,
  StatusSelect,
  RemoveButton
} from './styles'

function GameCard({ game, showRemove = false }) {
  const dispatch = useDispatch()
  const [imageFailed, setImageFailed] = useState(false)

  const savedGame = useSelector((state) =>
    state.collection.items.find((item) => item.id === game.id)
  )

  const favorite = Boolean(savedGame?.favorite)
  const rating = formatRating(game.rating)
  const detailPath = `/juego/${game.id}`

  return (
    <Card>
      <CoverLink
        to={detailPath}
        aria-label={`Ver detalles de ${game.name}`}
      >
        {game.background_image && !imageFailed ? (
          <CoverImage
            src={game.background_image}
            alt=""
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <ImageFallback>
            <Gamepad2 size={48} aria-hidden="true" />
          </ImageFallback>
        )}
      </CoverLink>

      <CardBody>
        <CardHeader>
          <TitleLink to={detailPath}>
            {game.name}
          </TitleLink>

          <FavoriteButton
            type="button"
            $active={favorite}
            aria-pressed={favorite}
            aria-label={`${favorite ? 'Quitar de' : 'Agregar a'} favoritos: ${game.name}`}
            onClick={() => dispatch(toggleFavorite(game))}
          >
            <Heart
              size={22}
              fill={favorite ? 'currentColor' : 'none'}
            />
          </FavoriteButton>
        </CardHeader>

        <CardMeta>
          {getReleaseYear(game.released)} · {formatPlatforms(game.platforms)}
        </CardMeta>

        <Rating>
          <Star size={17} fill="currentColor" />
          {rating}
        </Rating>

        <CardActions>
          {savedGame ? (
            <StatusSelect
              $status={savedGame.status}
              value={savedGame.status}
              aria-label={`Estado de ${game.name}`}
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
              type="button"
              onClick={() => dispatch(addGame(game))}
            >
              <Plus size={16} />
              Agregar a colección
            </AddButton>
          )}

          {showRemove && savedGame && (
            <RemoveButton
              type="button"
              aria-label={`Eliminar ${game.name}`}
              onClick={() => dispatch(removeGame(game.id))}
            >
              <Trash2 size={18} />
            </RemoveButton>
          )}
        </CardActions>
      </CardBody>
    </Card>
  )
}

export default GameCard