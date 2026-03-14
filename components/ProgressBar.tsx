interface Props {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: Props) {
  const percentage = ((current + 1) / total) * 100;

  return (
    <div className="w-full mb-6">
      <div className="flex justify-between text-sm mb-1">
        <span>
          Question {current + 1} / {total}
        </span>
      </div>

      <div className="w-full bg-gray-300 h-3 rounded">
        <div
          className="bg-purple-500 h-3 rounded"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}