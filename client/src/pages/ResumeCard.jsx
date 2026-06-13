import React from "react";
import { Link } from "react-router-dom";
import ScoreCircle from "../Icons/ScoreCircle";

const ResumeCard = ({ resume }) => {
  const { id, companyName, jobTitle, feedback, imagePath, resumeFileUrl } = resume;

  return (
    <Link
      to={`/app/analyze/${id}`}
      className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition flex flex-col gap-4 w-[400px] mx-auto relative overflow-hidden"
    >
      {/* SCORE */}
      <div className="absolute top-2 right-13 w-10 h-8">
        <ScoreCircle score={feedback.overallScore} />
      </div>

      {/* HEADER */}
      <div className="flex flex-col gap-2 pr-12">
        <h2 className="text-black font-bold break-words">
          {companyName}
        </h2>

        <h3 className="text-gray-500 break-words">
          {jobTitle}
        </h3>
      </div>

      {/* IMAGE */}
      <div className="w-full aspect-[3/4] overflow-hidden rounded-lg">
        {resumeFileUrl ? (
          <object
            data={`${resumeFileUrl}#toolbar=0&navpanes=0&scrollbar=0`}
            type="application/pdf"
            className="w-full h-full bg-white"
            aria-label="Uploaded resume preview"
          >
            <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-500 text-sm px-4 text-center">
              Uploaded resume preview
            </div>
          </object>
        ) : (
          <img
            src={imagePath}
            alt="resume"
            className="w-full h-full object-cover object-top"
          />
        )}
      </div>

      {/* SCORE TEXT */}
      <p className="text-sm">
        Score: {feedback.overallScore}%
      </p>
    </Link>
  );
};

export default ResumeCard;
