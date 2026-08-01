import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, File, X, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelection(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileSelection = (selectedFile) => {
    setError('');
    const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'text/plain'];
    if (!validTypes.includes(selectedFile.type)) {
      setError('Please upload a PDF, JPG, PNG, or TXT file.');
      return;
    }
    setFile(selectedFile);
  };

  const simulateUpload = () => {
    if (!file) return;
    setUploading(true);
    // Simulate upload delay for local mockup
    setTimeout(() => {
      setUploading(false);
      // Mock navigating to a newly created report
      navigate('/report/99');
    }, 2500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Upload Medical Report</h1>
        <p className="text-slate-500">Upload your lab results or medical report for AI analysis.</p>
      </div>

      <div className="glass-panel p-8">
        {!file ? (
          <div
            className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
              isDragging 
                ? 'border-brand-500 bg-brand-50 shadow-inner' 
                : 'border-slate-300 hover:border-brand-400 hover:bg-slate-50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="mx-auto w-16 h-16 mb-4 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center animate-bounce">
              <UploadCloud size={32} />
            </div>
            <h3 className="text-lg font-semibold text-slate-700 mb-2">Drag and drop your file here</h3>
            <p className="text-slate-500 mb-6">Support for PDF, JPG, PNG, or TXT up to 10MB</p>
            
            <label className="cursor-pointer inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-brand-600 hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/30 transform hover:-translate-y-0.5">
              Browse Files
              <input
                type="file"
                className="hidden"
                accept=".pdf,.jpg,.jpeg,.png,.txt"
                onChange={(e) => {
                  if (e.target.files?.[0]) handleFileSelection(e.target.files[0]);
                }}
              />
            </label>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-brand-100 text-brand-600 rounded-lg">
                  <File size={24} />
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 truncate max-w-[200px] sm:max-w-xs">{file.name}</h4>
                  <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              {!uploading && (
                <button
                  onClick={() => setFile(null)}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-start gap-3 text-amber-800">
              <AlertCircle size={20} className="shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium mb-1">Privacy Notice</p>
                <p>This is a demonstration application. Do not upload real sensitive health information. Any uploaded file is processed purely for educational demonstration.</p>
              </div>
            </div>

            <button
              onClick={simulateUpload}
              disabled={uploading}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-brand-600 hover:bg-brand-700 disabled:bg-brand-400 text-white font-medium rounded-xl transition-all shadow-lg shadow-brand-500/30"
            >
              {uploading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Analyzing Report...
                </>
              ) : (
                <>
                  <CheckCircle2 size={20} />
                  Analyze Report Now
                </>
              )}
            </button>
          </div>
        )}
        
        {error && (
          <p className="mt-4 text-center text-red-500 text-sm font-medium">{error}</p>
        )}
      </div>
    </div>
  );
}
