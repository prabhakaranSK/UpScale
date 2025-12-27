interface ProgressProps {
  percentage: number;
}

export default function Progress({ percentage }: ProgressProps) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-4">
      <div
        className="bg-blue-700 h-4 rounded-full transition-all"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
