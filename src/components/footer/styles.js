import styled from 'styled-components'

export const FooterContainer = styled.footer`
  margin-top: auto;
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`

export const FooterInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.lg};

  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: 28px ${({ theme }) => theme.layout.gutter};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`

export const FooterBrand = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`

export const FooterLogo = styled.img`
  width: 42px;
  height: 42px;
  object-fit: contain;
`

export const FooterInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong {
    color: ${({ theme }) => theme.colors.text};
    font-size: 16px;
  }

  span {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 12px;
  }
`

export const FooterCredits = styled.div`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 12px;
  line-height: 1.8;
  text-align: right;

  p {
    margin: 0;
  }

  a {
    color: ${({ theme }) => theme.colors.accent};
    text-decoration: underline;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    text-align: center;
  }
`