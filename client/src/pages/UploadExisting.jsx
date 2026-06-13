import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import pdfToText from "react-pdftotext";
import api from "../configs/api";

const UploadExisting = () => {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async (event) => {
    event.preventDefault();

    if (!file) {
      toast.error("Please choose a PDF resume first.");
      return;
    }

    try {
      setIsUploading(true);
      const resumeText = await pdfToText(file);

      if (!resumeText?.trim()) {
        toast.error("Could not read text from this PDF. Try another resume file.");
        return;
      }

      const { data } = await api.post(
        "/api/ai/upload-resume",
        {
          resumeText,
          title: title || file.name.replace(/\.pdf$/i, ""),
        },
        { headers: { Authorization: token } }
      );

      toast.success("Resume uploaded. You can edit it now.");
      navigate(`/app/builder/${data.resumeId}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent px-4">
      <form onSubmit={handleUpload} className="bg-white/85 backdrop-blur p-8 rounded-2xl shadow-md border w-full max-w-md text-center">
        <h2 className="text-xl font-semibold mb-2">
          Upload Your Existing Resume
        </h2>

        <p className="text-sm text-slate-500 mb-5">
          Upload a PDF and Resumify will extract the details into the resume builder.
        </p>

        <input
          type="text"
          placeholder="Resume title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="mb-4 w-full border p-2 rounded-lg"
        />

        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={(event) => setFile(event.target.files?.[0] || null)}
          className="mb-4 w-full border p-2 rounded-lg"
        />

        <button disabled={isUploading} className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-60">
          {isUploading ? "Uploading..." : "Upload and Edit"}
        </button>
      </form>
    </div>
  );
};

export default UploadExisting;
