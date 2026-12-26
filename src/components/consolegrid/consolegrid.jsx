import { ChevronRight } from 'lucide-react'

import {
  CONSOLE_GENERATIONS,
  getGenerationPath
} from '../../utils/consoleGenerations'

import { SectionTitle } from '../gamecatalog/styles'

import {
  GenerationSection,
  GenerationGrid,
  GenerationCard,
  GenerationImage,
  GenerationInfo,
  GenerationTitle,
  GenerationDescription
} from './styles'

function ConsoleGrid({ compact = false }) {
  return (
    <GenerationSection aria-labelledby="generations-title">
      <SectionTitle
        as={compact ? 'h2' : 'h1'}
        id="generations-title"
      >
        Consolas por generación
      </SectionTitle>

      <GenerationGrid>
        {CONSOLE_GENERATIONS.map((generation) => (
          <GenerationCard
            key={generation.id}
            to={getGenerationPath(generation)}
          >
            <GenerationImage
              $position={generation.position}
              aria-hidden="true"
            />

            <GenerationInfo>
              <GenerationTitle>
                {generation.title}
                <ChevronRight size={20} />
              </GenerationTitle>

              {!compact && (
                <GenerationDescription>
                  {generation.description}
                </GenerationDescription>
              )}
            </GenerationInfo>
          </GenerationCard>
        ))}
      </GenerationGrid>
    </GenerationSection>
  )
}

export default ConsoleGrid