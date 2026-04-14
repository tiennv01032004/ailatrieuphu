"use client";
import AnswerButton from "@/components/common/AnswerButton";
import QuestionFrame from "@/components/common/QuestionFrame";
import { getRandom, showGameHelp, shuffleArray } from "@/helper";

import { Box, Grid, Skeleton } from "@mui/material";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { supabase } from "@/lib/supabase";
import { setQuestions, resetQuestion } from "@/store/slices/questionSlice";

export default function Question() {
  const helpState = useSelector((state: any) => state.help);
  const { items, currentIndex } = useSelector((state: any) => state.question);

  const dispatch = useDispatch();

  useEffect(() => {
    let isMounted = true;
    dispatch(resetQuestion());
    const getData = async () => {
      const results = await Promise.all([
        supabase.from("question").select("*").eq("difficulty", "easy"),
        supabase.from("question").select("*").eq("difficulty", "medium"),
        supabase.from("question").select("*").eq("difficulty", "hard"),
      ]);

      if (isMounted) {
        const finalData = results
          .map((res) => {
            return shuffleArray(res.data || []).slice(0, 5);
          })
          .flat()
          .map((q) => {
            return {
              ...q,
              all_answer: shuffleArray([
                ...q.incorrect_answers,
                q.correct_answer,
              ]),
            };
          });

        console.log(finalData);
        dispatch(setQuestions(finalData));
      }
    };
    getData();

    return () => {
      isMounted = false;
    };
  }, []);

  const displayAnswers = useMemo(() => {
    if (!items[currentIndex]) return [];

    const currentQ = items[currentIndex];

    if (!helpState.isFiftyUsed) return currentQ.all_answer;

    const correctAnswer = currentQ.correct_answer;
    const incorrectAnswers = currentQ.incorrect_answers;
    const oneRandomIncorrect =
      incorrectAnswers[getRandom(incorrectAnswers.length)];

    return currentQ.all_answer.map((ans: string) =>
      ans === correctAnswer || ans === oneRandomIncorrect ? ans : "",
    );
  }, [items, currentIndex, helpState.isFiftyUsed]);

  useEffect(() => {
    if (helpState.isPhoneUsed) {
      const correctAnswer = items[currentIndex].correct_answer;

      showGameHelp(
        "Đang kết nối với người thân...",
        "Người thân trả lời",
        `Theo mình thì đáp án đúng là: ${correctAnswer}. Chắc chắn 90% luôn!`,
      );
    }

    if (helpState.isAudienceUsed) {
      const currentQ = items[currentIndex];
      const correctAnswer = currentQ.correct_answer;
      const audiencePercent = Math.floor(Math.random() * (100 - 80 + 1)) + 80;

      showGameHelp(
        "Đang lấy ý kiến khán giả...",
        "Kết quả bình chọn",
        `Có ${audiencePercent}% khán giả trong trường quay chọn đáp án: ${correctAnswer}`,
      );
    }
  }, [helpState.isPhoneUsed, helpState.isAudienceUsed]);

  if (!items || items.length === 0)
    return (
      <Box sx={{ mt: "auto", mb: 2 }}>
        <Skeleton
          variant="rectangular"
          height={100}
          sx={{ borderRadius: 8, mb: 4, bgcolor: "rgba(255,255,255,0.1)" }}
        />
        <Grid container spacing={3}>
          {[1, 2, 3, 4].map((i) => (
            <Grid size={{ xs: 12, sm: 6 }} key={i}>
              <Skeleton
                variant="rectangular"
                height={60}
                sx={{ borderRadius: 10, bgcolor: "rgba(255,255,255,0.05)" }}
              />
            </Grid>
          ))}
        </Grid>
      </Box>
    );

  return (
    <Box sx={{ mt: "auto", mb: 2 }}>
      <QuestionFrame>
        Câu hỏi {String(currentIndex + 1).padStart(2, "0")}:{" "}
        {items[currentIndex].question}
      </QuestionFrame>

      <Grid container spacing={3}>
        {displayAnswers.map((ans: any, index: number) => (
          <Grid size={{ xs: 12, sm: 6 }} key={index}>
            <AnswerButton
              letter={String.fromCharCode(65 + index)}
              text={ans}
              correct={items[currentIndex].correct_answer}
              disabled={ans === ""}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
