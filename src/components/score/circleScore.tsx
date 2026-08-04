import "./circleScore.css"

const UserScore = ({ score }: { score: number }) => {
  const percentage = Math.round(score * 10);

  const size = 68;
  const radius = 27;
  const strokeWidth = 5;

  const center = size / 2;

  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="user-score flex items-center gap-3">
      <div className="relative w-[68px] h-[68px]">
        <svg
          className="w-full h-full user-score-svg"
          viewBox={`0 0 ${size} ${size}`}
        >
          {/* Background Circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            stroke="#204529"
            strokeWidth={strokeWidth}
            fill="none"
          />

          {/* Progress Circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            stroke="#21d07a"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform={`rotate(-90 ${center} ${center})`}
          />
        </svg>

        <span className="absolute inset-0 flex items-center justify-center font-bold text-white">
          <span className="text-lg leading-none">{percentage}</span>
          <span className="text-[9px] self-start mt-[18px] ml-[1px]">%</span>
        </span>
      </div>

      <span className="text-base font-semibold text-white leading-5">
        User
        <br />
        Score
      </span>
    </div>
  );
};

export default UserScore;