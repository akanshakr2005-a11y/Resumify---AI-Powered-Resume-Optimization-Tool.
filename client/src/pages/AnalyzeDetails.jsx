import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Download, CheckCircle, AlertCircle, FileText } from "lucide-react";
import ScoreCircle from "../Icons/ScoreCircle";
import { getAnalysisById } from "../utils/analysisStorage";

const AnalyzeDetails = () => {
  const { id } = useParams();
  const resume = getAnalysisById(id);

  if (!resume) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-transparent p-6">
        <h2 className="text-2xl font-bold text-slate-800">Resume not found</h2>
        <Link to="/app/analyze/result" className="mt-4 text-indigo-600 hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Analysis
        </Link>
      </div>
    );
  }

  const { companyName, jobTitle, feedback, imagePath, resumeFileUrl, resumePath } = resume;

  const defaultTips = {
    ATS: ["Use more action verbs like 'led', 'designed', 'optimized'.", "Ensure your contact info is easy to find at the top.", "Avoid text inside tables or text boxes as ATS might skip it."],
    toneAndStyle: ["Keep bullet points consistent in length and tense.", "Avoid first-person pronouns ('I', 'me', 'my').", "Ensure spelling and grammar are error-free."],
    content: ["Include quantitative metrics for your achievements.", "Add clear descriptions for your personal/academic projects.", "Highlight achievements rather than just responsibilities."],
    structure: ["Use consistent fonts and margins.", "Ensure clear, distinct section headings.", "Keep formatting clean and easy to scan."],
    skills: ["Add more keywords matching the target role.", "Group skills by categories.", "Remove outdated skills or technologies."],
  };

  return (
    <div className="min-h-screen bg-transparent py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <Link
          to="/app/analyze/result"
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800 mb-8 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to List
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{companyName} Resume</h1>
            <p className="text-slate-500 mt-1">Targeting: <span className="font-semibold text-indigo-600">{jobTitle}</span></p>
          </div>
          {resumePath && (
            <a
              href={resumePath}
              download
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold shadow-md hover:bg-indigo-700 transition cursor-pointer"
            >
              <Download size={16} />
              Download PDF
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white/85 backdrop-blur p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col sm:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <ScoreCircle score={feedback.overallScore} />
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-2xl font-bold text-slate-800">AI Resume Score Analysis</h2>
                <p className="text-slate-500 mt-2 text-sm sm:text-base leading-relaxed">
                  Your uploaded resume has an overall rating of <span className="font-bold text-slate-800">{feedback.overallScore}%</span>. Use the recommendations below to improve ATS readability and recruiter impact.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(feedback).map(([key, val]) => {
                if (key === "overallScore") return null;
                const sectionName = key === "ATS" ? "ATS Compatibility" : key.replace(/([A-Z])/g, " $1");
                const score = val.score || 75;
                const tips = val.tips && val.tips.length > 0 ? val.tips : defaultTips[key] || [];

                return (
                  <div key={key} className="bg-white/85 backdrop-blur p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between animate-fade-in">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-slate-800 capitalize text-base">{sectionName}</h3>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          score >= 80 ? "bg-green-50 text-green-700 border border-green-200" :
                          score >= 60 ? "bg-amber-50 text-amber-700 border border-amber-200" :
                          "bg-red-50 text-red-700 border border-red-200"
                        }`}>
                          Score: {score}%
                        </span>
                      </div>

                      <div className="w-full bg-slate-100 h-2 rounded-full mb-6 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            score >= 80 ? "bg-green-500" :
                            score >= 60 ? "bg-amber-500" :
                            "bg-red-500"
                          }`}
                          style={{ width: `${score}%` }}
                        />
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recommendations</h4>
                        <ul className="space-y-2">
                          {tips.slice(0, 3).map((tip, idx) => (
                            <li key={idx} className="flex gap-2 text-xs text-slate-600 leading-normal">
                              {score >= 80 ? (
                                <CheckCircle size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                              ) : (
                                <AlertCircle size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />
                              )}
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="bg-white/85 backdrop-blur p-4 rounded-2xl shadow-sm border border-slate-200 w-full max-w-sm">
              <h3 className="font-bold text-slate-800 text-sm mb-4 flex items-center gap-2">
                <FileText size={16} className="text-slate-500" />
                Uploaded Resume
              </h3>
              <div className="w-full aspect-[3/4] overflow-hidden rounded-lg bg-slate-100 border border-slate-100 relative">
                {resumeFileUrl ? (
                  <object
                    data={`${resumeFileUrl}#toolbar=0&navpanes=0`}
                    type="application/pdf"
                    className="w-full h-full bg-white"
                    aria-label="Uploaded resume preview"
                  >
                    <a href={resumeFileUrl} target="_blank" rel="noreferrer" className="absolute inset-0 flex items-center justify-center text-indigo-600 text-sm px-4 text-center">
                      Open uploaded resume
                    </a>
                  </object>
                ) : imagePath ? (
                  <img
                    src={imagePath}
                    alt="resume preview"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-sm">
                    No preview image available
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyzeDetails;
