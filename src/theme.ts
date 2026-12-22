import { createTheme } from "@mui/material/styles";

// Same blue as Tailwind's blue-600/700, so MUI and Tailwind controls match.
export const PRIMARY = "#2563eb";
export const PRIMARY_DARK = "#1d4ed8";

const touchTarget = {
  "@media (pointer: coarse)": { minWidth: 44, minHeight: 44 },
};

const theme = createTheme({
  palette: {
    primary: { main: PRIMARY, dark: PRIMARY_DARK, contrastText: "#ffffff" },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: "none", "@media (pointer: coarse)": { minHeight: 44 } },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        // The grid's header buttons sit in a fixed-size row, so leave them alone.
        root: { "&:not(.MuiDataGrid-root *)": touchTarget },
      },
    },
  },
});

export default theme;
