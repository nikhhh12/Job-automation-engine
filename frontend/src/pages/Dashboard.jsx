import React from "react";
import UploadResume from "../components/UploadResume";
import JobCard from "../components/JobCard";
import { useStore } from "../store/useStore";

export default function Dashboard() {
  const loading = useStore((state) => state.loading);
  const matches = useStore((state) => state.matches);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* NAVBAR */}
      <div className="w-full bg-white shadow-sm mb-6 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">Job Automation</h1>
          <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">AI-Powered Matching</span>
        </div>
      </div>

      <div className="flex-1 max-w-5xl w-full mx-auto px-6 pb-16">
        {/* HERO SECTION */}
        <div className="mb-10 text-center mt-8">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Get Matched. Apply Faster.
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Upload your resume and let our intelligent engine handle the grueling job search for you.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-10">
          <UploadResume />
        </div>

        {/* LOADING SPINNER */}
        {loading && (
          <div className="mt-12 text-center animate-pulse">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-sm text-gray-500 font-medium mt-4">Analyzing resume semantics...</p>
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && matches.length === 0 && (
          <div className="mt-16 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-50 mb-6 shadow-inner">
              <svg className="w-10 h-10 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-gray-500 font-medium text-lg">Upload your resume to instantly see job matches</p>
          </div>
        )}

        {/* MATCH RESULTS GRID */}
        {!loading && matches.length > 0 && (
          <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Recommended Jobs</h2>
              <span className="text-sm font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full shadow-sm">
                {matches.length} Opportunities
              </span>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {matches.map((match, i) => (
                <JobCard key={i} job={match.job} score={match.score} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
