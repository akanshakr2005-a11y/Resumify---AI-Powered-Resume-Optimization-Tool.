import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import pdfToText from "react-pdftotext";
import ResumeCard from "./ResumeCard";
import api from "../configs/api";
import { readFileAsDataUrl, saveAnalysis } from "../utils/analysisStorage";
import { resumes } from "../utils/resumeData";

const AnalyzePage = () => {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyses = resumes;

  const handleAnalyze = async (event) => {
    event.preventDefault();

    if (!file) {
      toast.error("Please choose a PDF resume first.");
      return;
    }

    try {
      setIsAnalyzing(true);
      const resumeText = await pdfToText(file);
      const resumeFileUrl = await readFileAsDataUrl(file);

      if (!resumeText?.trim()) {
        toast.error("Could not read text from this PDF. Try another resume file.");
        return;
      }

      const { data } = await api.post(
        "/api/ai/analyze-resume",
        {
          resumeText,
          title: file.name.replace(/\.pdf$/i, ""),
          targetRole: targetRole || "General role",
        },
        { headers: { Authorization: token } }
      );

      const analysis = {
        ...data.analysis,
        id: data.analysis.id || Date.now().toString(),
        resumeFileUrl,
        resumePath: resumeFileUrl,
        imagePath: "",
      };

      saveAnalysis(analysis);
      toast.success("Resume analyzed successfully.");
      navigate(`/app/analyze/${analysis.id}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen p-6 bg-transparent">
      <form onSubmit={handleAnalyze} className="bg-white/85 backdrop-blur border border-slate-200 rounded-2xl shadow-sm p-5 mb-8 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-[1fr_1fr_auto] gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Target role</label>
            <input
              value={targetRole}
              onChange={(event) => setTargetRole(event.target.value)}
              placeholder="Frontend Developer, Data Analyst..."
              className="w-full border border-slate-300 rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Resume PDF</label>
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={(event) => setFile(event.target.files?.[0] || null)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white"
            />
          </div>

          <button disabled={isAnalyzing} className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium cursor-pointer hover:bg-indigo-700 transition disabled:opacity-60">
            {isAnalyzing ? "Analyzing..." : "Analyze"}
          </button>
        </div>
      </form>

      <section className="flex flex-col items-center text-center mt-10 mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">
          Track Your Applications & Resume Ratings
        </h1>

        <p className="text-slate-500 mt-3 max-w-xl">
          Upload a resume for AI feedback, compare scores, and review practical suggestions before applying.
        </p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {analyses && analyses.length > 0 ? (
          analyses.map((resume) => (
            <ResumeCard key={resume.id} resume={resume} />
          ))
        ) : (
          <p className="col-span-full text-center text-slate-500">
            No resumes found
          </p>
        )}
      </div>
    </div>
  );
};

export default AnalyzePage;
