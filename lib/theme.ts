"use client";
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  typography: {
    fontFamily: '"Cuprum", "Roboto", sans-serif',
  },
  palette: {
    mode: "dark",
    primary: {
      main: "#ffd700", // Vàng hoàng gia
    },
    secondary: {
      main: "#1a237e", // Xanh Navy đậm
    },
    background: {
      default: "#020220", // Màu nền cực tối
      paper: "#090a36",
    },
  },
  components: {
    // Bạn có thể định nghĩa style chung cho các Button tại đây
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "50px",
          textTransform: "none", // Không tự động viết hoa
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none", // Xóa gradient mặc định của MUI dark mode
        },
      },
    },
  },
});
