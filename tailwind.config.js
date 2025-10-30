module.exports = {
  content: [
    "./renderer/**/*.{js,jsx,ts,tsx}",
    "./index.html"
  ],
  theme: {
    extend: {
      colors: {
        'clay-primary': '#8B7FD5',
        'clay-success': '#7FBFA3',
        'clay-danger': '#E77B8A',
        'clay-warning': '#F5C896',
        'clay-surface': '#F0EDF6',
        'clay-bg-start': '#E8E4F3',
        'clay-bg-mid': '#EFE9F5',
        'clay-bg-end': '#F5F0FA',
        'clay-text': '#2D2438',
        'clay-text-secondary': '#5A4E6B',
        'clay-text-muted': '#8B7D9C',
        'clay-border': '#D4CEDF'
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem'
      },
      boxShadow: {
        'clay': '8px 8px 16px rgba(162, 148, 189, 0.2), -8px -8px 16px rgba(255, 255, 255, 0.8)',
        'clay-hover': '12px 12px 24px rgba(162, 148, 189, 0.3), -12px -12px 24px rgba(255, 255, 255, 0.9)',
        'clay-active': '4px 4px 8px rgba(162, 148, 189, 0.3), -4px -4px 8px rgba(255, 255, 255, 0.7)',
        'clay-inset': 'inset 4px 4px 8px rgba(162, 148, 189, 0.2), inset -4px -4px 8px rgba(255, 255, 255, 0.8)',
        'clay-deep': '16px 16px 32px rgba(162, 148, 189, 0.25), -16px -16px 32px rgba(255, 255, 255, 0.85)'
      },
      animation: {
        'bounce': 'bounce 1s infinite'
      },
      scale: {
        '102': '1.02'
      }
    }
  },
  plugins: []
}
