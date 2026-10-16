import { FileText, Zap, Sparkles } from "lucide-react";

type data ={
    coverLetters:number
}

export default function HeaderBanner({coverLetters}:data) {
  return (
    <div className="w-full mb-8 p-6 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6">
      
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Career Workspace</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
          Make your next career move count
        </h1>
        <p className="text-sm text-gray-500">
          Pick a tool below to generate tailored applications and boost your job hunt.
        </p>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        
        <div className="flex items-center gap-3.5 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl">
          <div className="p-2.5 bg-white rounded-lg shadow-sm border border-gray-100 text-gray-700">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">Cover Letters</p>
            <p className="text-lg font-bold text-gray-900">{Number(coverLetters)}</p>
          </div>
        </div>


      </div>
      
    </div>
  );
}