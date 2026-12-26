const theme = {
  colors: {
    background: '#12110F',
    surface: '#1D1A17',
    surfaceAlt: '#25221F',
    border: '#38312B',
    text: '#F5EEE4',
    muted: '#B6ADA0',
    accent: '#F3B458',
    accentHover: '#FFD087',
    accentText: '#1B1510',
    orange: '#C6543B',
    success: '#7FC197',
    info: '#84B4ED',
    danger: '#FA8B7E'
  },

  fonts: {
    body: 'system-ui, "Segoe UI", sans-serif',
    display: '"Trebuchet MS", "Segoe UI", sans-serif',
    retro: '"Consolas", "Courier New", monospace'
  },

  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px'
  },

  radius: {
    sm: '6px',
    md: '12px',
    lg: '20px'
  },

  breakpoints: {
    mobile: '640px',
    tablet: '960px'
  },

  layout: {
    maxWidth: '1920px',
    gutter: 'clamp(16px, 4vw, 56px)'
  }
}

export default theme