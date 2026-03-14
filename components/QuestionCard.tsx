// "use client"

// interface CardProps {
//   id:number
//   question: string;
//   options: string[];
//   onAnswer: (option: string) => void;
// }

// export default function QuestionCard({id, question,options,onAnswer}:CardProps){
//     return(
//         <>
//         <div className="bg-purple-100 p-6 rounded-lg shadow-md">
//             <h2 className='text-xl font-semibold mb-4'> {id}. {question}</h2>
//             <div>
//                 {options.map((option)=>(
//                     <button
//                     key={option}
//                     onClick={()=>onAnswer(option)}
//                     className='w-full  text-black py-4 rounded hover:bg-purple-400'>
//                         {option}
//                     </button>
//                 ))}
//             </div>
//         </div>
//         </>
//     )
// }

"use client";

import { useState } from "react";

interface CardProps {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  onNext: (selected: string) => void;
}

export default function QuestionCard({
  id,
  question,
  options,
  correctAnswer,
  onNext,
}: CardProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!selected) return;
    setSubmitted(true);

    setTimeout(() => {
      onNext(selected);
      setSubmitted(false);
      setSelected(null);
    }, 800);
  };

  return (
    <div className="bg-purple-100 p-6 rounded-lg shadow-md w-125">
      <h2 className="text-xl font-semibold mb-4">
        {id}. {question}
      </h2>

      <div className="space-y-3">
        {options.map((option) => {
          let bg = "bg-white";

          if (submitted) {
            if (option === correctAnswer) bg = "bg-green-200";
            else if (option === selected) bg = "bg-red-200";
          }

          return (
            <label
              key={option}
              className={`flex items-center gap-2 p-3 rounded cursor-pointer ${bg}`}
            >
              <input
                type="radio"
                name="answer"
                value={option}
                checked={selected === option}
                onChange={() => setSelected(option)}
              />
              {option}
            </label>
          );
        })}
      </div>

      <button
        onClick={handleSubmit}
        className="mt-5 w-full bg-purple-500 text-white py-2 rounded"
      >
        Next
      </button>
    </div>
  );
}