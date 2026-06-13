import { resumes } from "./resumeData";

const STORAGE_KEY = "resumify-analysis-results";

export const getStoredAnalyses = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export const saveAnalysis = (analysis) => {
  const next = [analysis, ...getStoredAnalyses()];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
};

export const getAllAnalyses = () => [...getStoredAnalyses(), ...resumes];

export const getAnalysisById = (id) => getAllAnalyses().find((resume) => resume.id === id);

export const readFileAsDataUrl = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(file);
});
