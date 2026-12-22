import React from "react";
import { Box, SxProps, Theme } from "@mui/material";

interface ResponsiveBoxProps {
  children: React.ReactNode;
  sx?: SxProps<Theme>;
}

const ResponsiveBox: React.FC<ResponsiveBoxProps> = ({ children, sx }) => {
  return (
    <Box
      sx={{
        p: 2,
        width: "100%",
        ...sx, // Merge additional styles
      }}
    >
      {children}
    </Box>
  );
};

export default ResponsiveBox;
