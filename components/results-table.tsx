'use client';

import { Printer } from 'lucide-react';

interface Subject {
  sno: number;
  code: string;
  name: string;
  gradeSecured: string;
  gradePoints: number;
  result: string;
  credits: number;
}

interface StudentData {
  name: string;
  hallTicket: string;
  branch: string;
  subjects: Subject[];
  registered: number;
  appeared: number;
  passed: number;
  total: number;
  result: string;
  sgpa: number | null;
}

export default function ResultsTable({ studentData }: { studentData: StudentData }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-200">
      {/* Print Button */}
      <div className="p-6 border-b border-gray-200 flex justify-center">
        <button
          onClick={handlePrint}
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full flex items-center gap-2 transition-colors"
        >
          <Printer className="w-5 h-5" />
          Print
        </button>
      </div>

      {/* Student Info */}
      <div className="border border-gray-400 p-6 mx-6 mt-6 mb-6">
        <div className="flex gap-8">
          <div className="flex gap-2">
            <p className="text-gray-900 font-bold">Name</p>
            <p className="text-gray-900">{studentData.name}</p>
          </div>
          <div className="flex gap-2">
            <p className="text-gray-900 font-bold">Hall Ticket</p>
            <p className="text-gray-900">{studentData.hallTicket}</p>
          </div>
          <div className="flex gap-2">
            <p className="text-gray-900 font-bold">Branch</p>
            <p className="text-gray-900">{studentData.branch}</p>
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="overflow-x-auto mx-6">
        <table className="w-full border border-gray-400">
          <thead>
            <tr className="bg-white border-b border-gray-400">
              <th className="px-4 py-4 text-left text-sm font-bold text-gray-900 border-r border-gray-400">S.NO</th>
              <th className="px-4 py-4 text-left text-sm font-bold text-gray-900 border-r border-gray-400">Subject Code</th>
              <th className="px-4 py-4 text-left text-sm font-bold text-gray-900 border-r border-gray-400">Subjects</th>
              <th className="px-4 py-4 text-left text-sm font-bold text-gray-900 border-r border-gray-400">Grade Secured</th>
              <th className="px-4 py-4 text-center text-sm font-bold text-gray-900 border-r border-gray-400">Grade Points</th>
              <th className="px-4 py-4 text-center text-sm font-bold text-gray-900 border-r border-gray-400">Result</th>
              <th className="px-4 py-4 text-center text-sm font-bold text-gray-900">Credits</th>
            </tr>
          </thead>
          <tbody>
            {studentData.subjects.map((subject, idx) => (
  <tr key={subject.code} className={`border-b border-gray-400 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-100'}`}>
    <td className="px-4 py-4 text-sm font-normal text-gray-900 border-r border-gray-400">{subject.sno}</td>
    <td className="px-4 py-4 text-sm font-normal text-gray-900 border-r border-gray-400">{subject.code}</td>
    <td className="px-4 py-4 text-sm font-normal text-gray-900 border-r border-gray-400">{subject.name}</td>
    <td className="px-4 py-4 text-sm font-normal text-gray-900 text-center border-r border-gray-400">{subject.gradeSecured}</td>
    <td className="px-4 py-4 text-sm font-normal text-gray-900 text-center border-r border-gray-400">{subject.gradePoints}</td>
    <td className="px-4 py-4 text-sm font-normal text-gray-900 text-center border-r border-gray-400">{subject.result}</td>
    <td className="px-4 py-4 text-sm font-normal text-gray-900 text-center">{subject.credits}</td>
  </tr>
))}
            {/* Summary Row */}
            <tr className="bg-white border-b border-gray-400 font-bold">
              <td colSpan={2} className="px-4 py-4 text-sm text-gray-900 border-r border-gray-400">
                *Note: -Z Indicates Withheld
              </td>
              <td colSpan={1} className="px-4 py-4 text-sm text-gray-900 border-r border-gray-400">
                REGISTERED: {studentData.registered}
              </td>
              <td className="px-4 py-4 text-sm text-gray-900 text-center border-r border-gray-400">
                APPEARED: {studentData.appeared}
              </td>
              <td className="px-4 py-4 text-sm text-gray-900 text-center border-r border-gray-400">
                PASSED: {studentData.passed}
              </td>
              <td className="px-4 py-4 text-sm text-gray-900 text-center border-r border-gray-400">
                TOTAL
              </td>
              <td className="px-4 py-4 text-sm text-gray-900 text-center">
                {studentData.total}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Result Summary */}
      <div className="border border-gray-400 mx-6 mt-0 p-6">
        <div className="flex gap-12">
          <div>
            <p className="text-gray-900 text-sm font-bold inline">Result : </p>
            <p className={`text-lg font-bold inline ${studentData.result === 'FAIL' ? 'text-red-600' : 'text-green-600'}`}>
              {studentData.result}
            </p>
          </div>
          <div>
            <p className="text-gray-900 text-sm font-bold inline">Semester Grade Point Average(SGPA) : </p>
            <p className="text-lg font-bold inline text-green-600">{studentData.sgpa || '8.25'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
