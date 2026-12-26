import {
  FooterContainer,
  FooterInner,
  FooterBrand,
  FooterLogo,
  FooterInfo,
  FooterCredits
} from './styles'

function Footer() {
  return (
    <FooterContainer>
      <FooterInner>
        <FooterBrand>
          <FooterLogo
            src="/favicon.svg"
            alt=""
          />

          <FooterInfo>
            <strong>ENTRE CARTUCHOS</strong>
            <span>Proyecto académico · EBAC</span>
          </FooterInfo>
        </FooterBrand>

        <FooterCredits>
          <p>Desarrollado por Edwin Emmanuel Rojas Morales</p>

          <p>
            Datos proporcionados por{' '}
            <a
              href="https://rawg.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              RAWG
            </a>
          </p>
        </FooterCredits>
      </FooterInner>
    </FooterContainer>
  )
}

export default Footer