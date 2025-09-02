import { Progress } from "@/components/ui/progress";

// Define the props interface for type safety
interface ProgressBarProps {
  completedTasks: number;
  totalTasks: number;
}

export default function ProgressBar({ completedTasks, totalTasks }: ProgressBarProps) {
  // Calculate progress percentage
  const progressPercentage: number = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="w-full max-w-md mx-auto p-4">
      <div className="mb-2 flex justify-between items-center">
        <span className="text-sm font-medium text-gray-600">Task Progress</span>
        <span className="text-sm font-bold text-green-600">{Math.round(progressPercentage)}%</span>
      </div>
      <Progress
        value={progressPercentage}
        className="h-2 bg-gray-200"
        indicatorClassName="bg-cyan-600"
      />
      <div className="mt-2 text-sm text-gray-500">
        {completedTasks} of {totalTasks} tasks completed
      </div>
    </div>
  );
}