export const theme = {
  colors: {
    white: "#FFF",

    "purple-light": "#DFDAF2",
    "purple-base": "#6A46EB",

    "gray-100": "#FAFAFA",
    "gray-200": "#F0F0F0",
    "gray-300": "#E6E5E5",
    "gray-400": "#A1A2A1",
    "gray-500": "#676767",
    "gray-600": "#4A4A4A",
    "gray-700": "#0F0F0F",

    "danger-light": "#FFD6D6",
    "danger-base": "#DB4D4D",
    "danger-dark": "#9E4949",
    "success-light": "#BFF7BE",
    "success-base": "#4BB84A",
    "success-dark": "#30752F",
    "info-light": "#CEEFFF",
    "info-base": "#2AA1D9",
    "info-dark": "#1D7096",
  },

  fontSize: {
    lg: 18,
    md: 16,
    sm: 14,
    xs: 12,
  },

  fontHeight: {
    lg: 25,
    md: 22,
    sm: 19,
    xs: 16,
  },

  fontFamily: {
    base: "Lato_400Regular",
    bold: "Lato_700Bold",
  },
} as const;
