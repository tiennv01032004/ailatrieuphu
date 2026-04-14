"use client";

import {
  Box,
  Container,
  Grid,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import Help from "./Help";
import Question from "./Question";
import Money from "./Money";

export default function PlayWrapper() {
  return (
    <Box
      sx={{
        color: "white",
        pt: 3,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid
            size={{ xs: 12, md: 9 }}
            sx={{
              backgroundImage:
                "url('https://cdn-images.vtv.vn/2021/1/6/dsc04547-1609922835801413832279.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              display: "flex",
              flexDirection: "column",
              p: 3,
            }}
          >
            <Help />
            <Question />
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <Money />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
