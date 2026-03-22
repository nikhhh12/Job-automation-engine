import React, { useState } from "react";
import { autoApply } from "../services/api";
import { Building2, MapPin } from "lucide-react";

export default function JobCard({ job, score }) {
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  const handleApply = async () => {
    setApplying(true);
    try {
      await autoApply({
        job,
        profile: { name: "User", email: "user@example.com" },
        coverLetter: "Generated cover letter..."
      });
      setApplied(true);
      alert("Application started!");
    } catch (error) {
      console.error("Apply error:", error);
      alert("Failed to apply");
    } finally {
      setApplying(false);
    }
  };

  const scorePercent = typeof score === 'number' && score <= 1 ? (score * 100).toFixed(1) : score || 0;
  const pWidth = typeof score === 'number' && score <= 1 ? score * 100 : score || 0;

  return (
    <div className="p-6 border border-gray-100 rounded-2xl shadow-sm bg-white hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
      <div className="flex-1">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-extrabold text-xl text-gray-900 tracking-tight leading-tight">
            {job?.title || "Job Role"}
          </h3>
          <span className="flex-shrink-0 inline-flex items-center justify-center px-2 py-1 ml-3 text-xs font-bold leading-none text-green-700 bg-green-100 rounded-md">
            {scorePercent}% Match
          </span>
        </div>
        
        <div className="space-y-2 mb-6">
          {job?.company && (
            <p className="text-sm text-gray-600 flex items-center gap-2 font-medium">
              <Building2 className="w-4 h-4 text-gray-400" /> {job.company}
            </p>
          )}
          {job?.location && (
            <p className="text-sm text-gray-500 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-400" /> {job.location}
            </p>
          )}
        </div>

        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mb-6">
          <div
            className="bg-green-500 h-2 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${pWidth}%` }}
          />
        </div>
      </div>

      <button
        className={`w-full py-3 rounded-xl font-bold transition-all duration-300 outline-none focus:ring-4 focus:ring-gray-200 ${applied ? 'bg-green-50 text-green-700 border border-green-200 cursor-not-allowed' : applying ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-800 hover:shadow-lg hover:-translate-y-0.5'}`}
        onClick={() => !applied && !applying && handleApply()}
        disabled={applying || applied}
      >
        {applied ? "Application started!" : applying ? "Applying via AI..." : "Auto Apply"}
      </button>
    </div>
  );
}
