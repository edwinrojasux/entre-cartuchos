import { useSelector } from 'react-redux'
import { Bookmark, Play, CircleCheck, ChevronRight } from 'lucide-react'

import { getCollectionStats } from '../../utils/collectionUtils'
import { SectionTitle } from '../gamecatalog/styles'

import {
  SummarySection,
  SummaryGrid,
  StatCard,
  StatLabel,
  StatValue,
  StatCaption
} from './styles'

function CollectionSummary({ heading = 'Mi colección' }) {
  const items = useSelector((state) => state.collection.items)
  const stats = getCollectionStats(items)

  const cards = [
    {
      key: 'pending',
      label: 'Pendientes',
      Icon: Bookmark
    },
    {
      key: 'playing',
      label: 'Jugando',
      Icon: Play
    },
    {
      key: 'completed',
      label: 'Completados',
      Icon: CircleCheck
    }
  ]

  return (
    <SummarySection>
      <SectionTitle>{heading}</SectionTitle>

      <SummaryGrid>
        {cards.map(({ key, label, Icon }) => (
          <StatCard
            key={key}
            $status={key}
            to={`/coleccion?estado=${key}`}
          >
            <StatLabel>
              <Icon size={22} />
              {label}
            </StatLabel>

            <StatValue>{stats[key]}</StatValue>

            <StatCaption>
              Ver colección
              <ChevronRight size={16} />
            </StatCaption>
          </StatCard>
        ))}
      </SummaryGrid>
    </SummarySection>
  )
}

export default CollectionSummary