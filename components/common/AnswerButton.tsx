import {
  notifyComfirm,
  notifyError,
  notifySuccess,
  notifyWinner,
  notifyQuit,
} from "@/helper";
import { Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";

import { useDispatch, useSelector } from "react-redux";
import { resetHelp } from "@/store/slices/helpSlice";
import { nextQuestion } from "@/store/slices/questionSlice";
import { moneyPyramid } from "@/constants";

interface AnswerButtonProps {
  letter?: string;
  text?: string;
  correct: string;
  disabled?: boolean;
}

export default function AnswerButton({
  letter,
  text,
  correct,
  disabled,
}: AnswerButtonProps) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { currentIndex } = useSelector((state: any) => state.question);

  const handleAnswer = () => {
    notifyComfirm().then(({ isConfirmed }) => {
      if (isConfirmed) {
        if (text === correct) {
          if (currentIndex === 14) {
            notifyWinner(moneyPyramid[14 - currentIndex]).then(
              ({ isConfirmed }) => {
                if (isConfirmed) {
                  router.push("/");
                  dispatch(resetHelp());
                }
              },
            );
          } else {
            notifySuccess().then(({ isConfirmed }) => {
              if (isConfirmed) {
                dispatch(nextQuestion());
                dispatch(resetHelp());
              } else {
                notifyQuit(moneyPyramid[14 - currentIndex]).then(
                  ({ isConfirmed }) => {
                    if (isConfirmed) {
                      router.push("/");
                      dispatch(resetHelp());
                    }
                  },
                );
              }
            });
          }
        } else {
          notifyError().then(() => {
            router.push("/");
            dispatch(resetHelp());
          });
        }
      }
    });
  };

  return (
    <Button
      fullWidth
      variant="outlined"
      disabled={disabled}
      onClick={handleAnswer}
      sx={{
        p: 2.5,
        borderColor: "#5c6bc0",
        bgcolor: "rgba(26, 35, 126, 0.8)",
        color: "white",
        borderRadius: "15px",
        justifyContent: "flex-start",
        height: "100%",
        transition: "all 0.2s ease-in-out",

        "&:hover": {
          bgcolor: "primary.main",
          borderColor: "white",
          color: "black",
          "& .letter": { color: "black" },
          "& .text": { color: "black" },
        },
      }}
    >
      <Typography
        component="span"
        className="letter"
        sx={{
          color: "primary.main",
          fontWeight: "bold",
          mr: 3,
          fontSize: "1.4rem",
        }}
      >
        {letter}.
      </Typography>
      <Typography
        className="text"
        sx={{
          fontSize: "1.3rem",
          fontWeight: "bold",
          color: "white",
        }}
      >
        {text}
      </Typography>
    </Button>
  );
}
