import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Plus, ChevronRight, Activity } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();

  // Mock data for demonstration purposes
  const mockReports = [
    { id: 1, filename: 'CBC_Blood_Test.pdf', date: '2023-10-15', status: 'Analyzed' },
    { id: 2, filename: 'Lipid_Panel_Results.jpg', date: '2023-09-22', status: 'Analyzed' },
    { id: 3, filename: 'Liver_Function_Test.pdf', date: '2023-05-11', status: 'Analyzed' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Your Medical Reports</h1>
          <p className="text-slate-500 mt-1">View and understand your lab results with AI-powered insights.</p>
        </div>
        <button
          onClick={() => navigate('/upload')}
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-xl shadow-lg shadow-brand-500/30 transition-all transform hover:scale-105 active:scale-95"
        >
          <Plus size={20} />
          Upload New Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 flex items-start gap-4 border-t-4 border-t-brand-500">
          <div className="p-3 bg-brand-100 text-brand-600 rounded-xl">
            <FileText size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">3</h3>
            <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Total Reports</p>
          </div>
        </div>
        <div className="glass-panel p-6 flex items-start gap-4 border-t-4 border-t-blue-500">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
            <Activity size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">12</h3>
            <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Metrics Tracked</p>
          </div>
        </div>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 bg-white/50">
          <h3 className="font-semibold text-lg text-slate-800">Recent Uploads</h3>
        </div>
        <ul className="divide-y divide-slate-100">
          {mockReports.map((report) => (
            <li key={report.id} className="group hover:bg-slate-50/80 transition-colors cursor-pointer" onClick={() => navigate(`/report/${report.id}`)}>
              <div className="px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-slate-100 text-slate-500 rounded-lg group-hover:bg-brand-100 group-hover:text-brand-600 transition-colors">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 group-hover:text-brand-700 transition-colors">{report.filename}</h4>
                    <p className="text-sm text-slate-500">Uploaded on {new Date(report.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                    {report.status}
                  </span>
                  <ChevronRight size={20} className="text-slate-400 group-hover:text-brand-500 transition-colors group-hover:translate-x-1 transform duration-300" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
