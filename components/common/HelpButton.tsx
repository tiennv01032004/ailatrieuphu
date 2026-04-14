import { audience, fiftyFifty, phoneCall } from "@/store/slices/helpSlice";
import { Button } from "@mui/material";
import { ElementType, useState } from "react";
import { useDispatch } from "react-redux";

interface HelpButtonProps {
  IconComponent: ElementType;
  index: number;
}

export default function HelpButton({ IconComponent, index }: HelpButtonProps) {
  const dispatch = useDispatch();
  const [active, setActive] = useState(false);

  const handleHelp = () => {
    if (active) return;

    if (index === 0) {
      dispatch(fiftyFifty());
      setActive(true);
    } else if (index === 1) {
      dispatch(phoneCall());
      setActive(true);
    } else if (index === 2) {
      dispatch(audience());
      setActive(true);
    }
  };

  return (
    <Button
      variant="contained"
      disabled={active}
      onClick={handleHelp}
      sx={{
        borderRadius: "50%",
        width: { xs: 56, sm: 64, md: 72 },
        height: { xs: 56, sm: 64, md: 72 },
        flexShrink: 0,
        bgcolor: active ? "black !important" : "secondary.main",
        border: { xs: "2px solid #ffd700", md: "3px solid #ffd700" },
        boxShadow: `0 0 10px #ffd700`,
        minWidth: 0,
        padding: 0,
        "&:hover": {
          bgcolor: "#283593",
          transform: { xs: "none", md: "scale(1.1) rotate(10deg)" },
        },
        "&.Mui-disabled": {
          bgcolor: "black",
          opacity: 0.6,
          border: "2px solid #555",
          boxShadow: "none",
        },

        transition: "all 0.3s",
      }}
    >
      <IconComponent
        sx={{
          color: "primary.main",
          fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2rem" },
        }}
      />
    </Button>
  );
}
