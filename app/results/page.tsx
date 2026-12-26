'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Home, FileText, BarChart3, ClipboardList, Bell, AlertCircle } from 'lucide-react';
import ResultsTable from '@/components/results-table';

const examTitles: Record<string, string> = {
  'btech3-sem2-rkr21-supply': 'B.Tech 3 Year 2 Sem RKR21 Supply DECEMBER-2025/JANUARY-2026 Examination Results',
  'btech3-sem1-kr20-supply': 'B.Tech 3 Year 1 Sem KR20 Supply DECEMBER-2025 Examination Results',
  'btech3-sem1-kr21-supply': 'B.Tech 3 Year 1 Sem KR21 Supply DECEMBER-2025 Examination Results',
  'btech3-sem1-kr21-supply-2': 'B.Tech 3 Year 1 Sem KR21 Supply DECEMBER-2025 Examination Results',
  'btech3-sem1-kr23-regular': 'B.Tech 3 Year 1 Sem KR23 Regular December-2025 Examination Results',
  'btech1-sem2-rkr21-supply-revaluation': 'B.Tech 1 Year 2 Sem RKR21 Supply July-2025 Examination Revaluation Results',
  'btech1-sem1-kr23-supply-august': 'B.Tech 1 Year 1 Sem KR23 Supply August-2025 Examination Revaluation Results',
};

export default function ResultsPage({ params }: { params: { id: string } }) {
  const [hallTicket, setHallTicket] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [studentData] = useState({
    name: 'T SAI NIKSHIT REDDY',
    hallTicket: '23BD1A661Y',
    branch: 'CSM',
    subjects: [
      
  { sno: 1, code: '23701', name: 'PROJECT STAGE -1', gradeSecured: 'O', gradePoints: 10, result: 'P', credits: 3 },
  { sno: 2, code: '23702', name: 'SKILL DEVELOPMENT COURSE-III', gradeSecured: 'A', gradePoints: 8, result: 'P', credits: 1 },
  { sno: 3, code: '237AA', name: 'BUSINESS ECONOMICS', gradeSecured: 'A', gradePoints: 8, result: 'P', credits: 3 },
  { sno: 4, code: '237AE', name: 'DATA VISUALIZATION TECHNIQUES', gradeSecured: 'A', gradePoints: 8, result: 'P', credits: 3 },
  { sno: 5, code: '237AH', name: 'NATURE INSPIRED COMPUTING', gradeSecured: 'A+', gradePoints: 9, result: 'P', credits: 2 },
  { sno: 6, code: '237AJ', name: 'AI TECHNOLOGIES', gradeSecured: 'A+', gradePoints: 9, result: 'P', credits: 3 },
  { sno: 7, code: '237AK', name: 'AI IN HEALTH CARE', gradeSecured: 'A', gradePoints: 8, result: 'P', credits: 3 },
  { sno: 8, code: '237AL', name: 'PROFESSIONAL ETHICS', gradeSecured: 'B+', gradePoints: 7, result: 'P', credits: 2 }
    ],
    registered: 10,
    appeared: 10,
    passed: 10,
    total: 20,
    result: 'PASS',
    sgpa: 8.45
  });

  const handleShowResults = () => {
    if (hallTicket.trim() && dateOfBirth.trim()) {
      setShowResults(true);
    }
  };

  const handleClear = () => {
    setHallTicket('');
    setDateOfBirth('');
    setShowResults(false);
  };

  const examTitle = examTitles[params.id] || 'B.Tech 4 Year 1 Sem KR23 Regular NOVEMBER-2026 Results';

  return (
    <div className="min-h-screen bg-background">
      {/* Colored Header Bar */}
      <div className="h-4 bg-gradient-to-r from-orange-400 via-yellow-400 to-teal-400"></div>

      {/* Navigation */}
      <nav className="bg-gray-100 border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center gap-8 py-4">
            <Link href="/" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors font-semibold">
              <Home className="w-5 h-5" />
              <span>Home</span>
            </Link>
            <Link href="#" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors font-semibold">
              <FileText className="w-5 h-5" />
              <span>Hall Tickets</span>
            </Link>
            <Link href="/" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors font-semibold">
              <BarChart3 className="w-5 h-5" />
              <span>Results</span>
            </Link>
            <Link href="#" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors font-semibold">
              <ClipboardList className="w-5 h-5" />
              <span>Transcripts</span>
            </Link>
            <Link href="#" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors font-semibold">
              <Bell className="w-5 h-5" />
              <span>Notifications</span>
              <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded ml-1">NEW</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 max-w-6xl py-8">
        {/* Title Banner */}
        <div className="bg-blue-600 text-white rounded-lg p-8 mb-8 text-center">
          <div className="text-4xl mb-2"></div>
          <h1 className="text-3xl font-bold">{examTitle}</h1>
        </div>

        {/* Form Section */}
        <div className="bg-white rounded-lg p-8 mb-8 shadow-md border border-gray-200">
          <div className="space-y-6">
            {/* Hall Ticket Number */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 font-semibold mb-3">
                <FileText className="w-5 h-5 text-blue-600" />
                Hall Ticket Number
              </label>
              <input
                type="text"
                placeholder="Enter Hall Ticket Number"
                value={hallTicket}
                onChange={(e) => setHallTicket(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 text-lg"
              />
            </div>

            {/* Date of Birth */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 font-semibold mb-3">
                <FileText className="w-5 h-5 text-blue-600" />
                Date of Birth
              </label>
              <input
                type="text"
                placeholder="DD/MM/YYYY"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 text-lg"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4 justify-center">
              <button
                onClick={handleShowResults}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full flex items-center gap-2 transition-colors"
              >
                <BarChart3 className="w-5 h-5" />
                Show Results
              </button>
              <button
                onClick={handleClear}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full flex items-center gap-2 transition-colors"
              >
                <AlertCircle className="w-5 h-5" />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Results Section */}
        {showResults && (
          <ResultsTable studentData={studentData} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-200 py-4 text-center text-sm text-gray-600">
        Copyright © 2026 <a href="#" className="text-blue-600 hover:underline">Teleparadigm Networks</a>
      </footer>
    </div>
  );
}
