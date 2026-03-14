"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
import QuestionCard from "@/components/QuestionCard";
import { questions } from "@/data/questions";
import ProgressBar from "@/components/ProgressBar";
import Timer from "@/components/Timer";


export default function QuizPage(){
    const [current,setCurrent]=useState(0);
    const [score,setScore]=useState(0);
    const router=useRouter();

  const handleNext = (selected: string) => {
    let updatedScore = score;

    if (selected === questions[current].answer) {
      updatedScore = score + 1;
      setScore(updatedScore);
    }

    const nextQn = current + 1;

    if (nextQn < questions.length) {
      setCurrent(nextQn);
    } else {
      router.push(`/result?score=${updatedScore}`);
    }
  };

    const handleTimeUp = () => {
      router.push(`/result?score=${score}`);
  };



    return (
    <div className="flex flex-col items-center justify-center h-screen w-150 mx-auto">

      <ProgressBar current={current} total={questions.length} />

       <Timer duration={900} onTimeUp={handleTimeUp} />

      <QuestionCard
        id={questions[current].id}
        question={questions[current].question}
        options={questions[current].options}
        correctAnswer={questions[current].answer}
        onNext={handleNext}
      />
    </div>
    
    )
}