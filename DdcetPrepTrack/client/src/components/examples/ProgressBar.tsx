import { ProgressBar } from "../ProgressBar";

export default function ProgressBarExample() {
  return (
    <div className="space-y-6 w-full max-w-md">
      <ProgressBar
        label="Overall Exam Progress"
        value={12}
        total={20}
        variant="primary"
        size="lg"
      />
      <ProgressBar
        label="Today's Progress"
        value={3}
        total={5}
        variant="secondary"
        size="md"
      />
    </div>
  );
}
