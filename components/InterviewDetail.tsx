import DisplayTechIcons from "@/components/DisplayTechIcons";
import dayjs from "dayjs";
import { cn } from "@/lib/utils";

interface InterviewDetailProps {
  interview: {
    id: string;
    role: string;
    level: string;
    type: string;
    techstack: string[];
    questions: string[];
    createdAt: string;
  };
}

const InterviewDetail = ({ interview }: InterviewDetailProps) => {
  const normalizedType = interview.type.charAt(0).toUpperCase() + interview.type.slice(1);
  
  const badgeColor = 
    {
      Technical: "bg-light-800",
      Behavioral: "bg-light-400",
      Mixed: "bg-light-600",
    }[normalizedType] || "bg-light-600";

  const levelColor =
    {
      beginner: "bg-blue-100 text-blue-800",
      intermediate: "bg-yellow-100 text-yellow-800",
      expert: "bg-red-100 text-red-800",
    }[interview.level] || "bg-gray-100 text-gray-800";

  const formattedDate = dayjs(interview.createdAt).format("MMM D, YYYY");

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="card-border">
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold capitalize mb-2">
                {interview.role} Interview
              </h2>
              <div className="flex gap-3 items-center">
                <div 
                  className={cn(
                    "w-fit px-4 py-2 rounded",
                    badgeColor
                  )}
                >
                  <p className="badge-text capitalize">{normalizedType}</p>
                </div>
                <span 
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${levelColor}`}
                >
                  {interview.level}
                </span>
              </div>
            </div>
            <div className="text-right text-gray-500">
              <p className="text-sm">Created on</p>
              <p className="font-semibold">{formattedDate}</p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="border-t pt-4">
            <h3 className="font-semibold mb-3">Technologies</h3>
            <DisplayTechIcons techStack={interview.techstack} />
          </div>
        </div>
      </div>

      {/* Questions Section */}
      <div className="card-border">
        <div className="p-6">
          <h3 className="text-xl font-bold mb-4">
            Interview Questions ({interview.questions.length})
          </h3>
          <div className="space-y-4">
            {interview.questions.map((question: string, index: number) => (
              <div key={index} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0 flex items-start justify-center">
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-primary text-white font-semibold text-sm">
                    {index + 1}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-base text-gray-700">{question}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interview Summary */}
      <div className="card-border">
        <div className="p-6">
          <h3 className="text-xl font-bold mb-4">Interview Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Role</p>
              <p className="font-semibold capitalize">{interview.role}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Level</p>
              <p className="font-semibold capitalize">{interview.level}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Type</p>
              <p className="font-semibold capitalize">{interview.type}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Questions</p>
              <p className="font-semibold">{interview.questions.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewDetail;
