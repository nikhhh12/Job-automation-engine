import React, { useState, useRef } from "react";
import { uploadAndMatch } from "../services/api";
import { useStore } from "../store/useStore";
import { Upload } from "lucide-react";

export default function UploadResume() {
  const [file, setFile] = useState(null);
  const loading = useStore((state) => state.loading);
  const setLoading = useStore((state) => state.setLoading);
  const setMatches = useStore((state) => state.setMatches);
  const setExtractedText = useStore((state) => state.setExtractedText);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file first.");
    
    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    try {
      const res = await uploadAndMatch(formData);
      setMatches(res.data.matches || []);
      setExtractedText(res.data.extracted_text || "");
    } catch (error) {
      console.error(error);
      alert("Failed to upload and match resume. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border-2 border-dashed border-gray-300 bg-white p-10 rounded-2xl text-center hover:border-blue-500 hover:shadow-md transition-all duration-300 group">
      <div 
        className="cursor-pointer" 
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 group-hover:scale-105 transition-all duration-300">
          <Upload className="w-8 h-8 text-blue-600" />
        </div>
        <p className="text-gray-600 font-semibold text-xl mb-2">
          {file ? file.name : "Drag & drop your resume"}
        </p>
        <p className="text-gray-400 text-sm mb-6">
          or <span className="text-blue-600 hover:underline">click to browse</span> (PDF only)
        </p>
      </div>

      <input
        type="file"
        accept=".pdf"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className={`w-full sm:w-auto px-10 py-3 rounded-xl font-bold transition-all duration-300 shadow-sm ${file && !loading ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5' : 'bg-gray-300 text-white cursor-not-allowed'}`}
      >
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>
    </div>
  );
}
