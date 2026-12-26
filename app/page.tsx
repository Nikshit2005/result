'use client';

import Link from 'next/link';
import { AlertCircle, Calendar, Megaphone } from 'lucide-react';
import Navigation from '@/components/navigation';

export default function Home() {
  const examResults = [
    {
      id: 'btech4-sem1-rkr21-supply',
      title: 'B.Tech 4 Year 1 Sem RKR21 Supply NOVEMBER-2026 Examination Results',
      date: '26/12/2026',
      revaluationDeadline: '27-12-2026'
    },
    {
      id: 'btech4-sem1-kr20-supply',
      title: 'B.Tech 4 Year 1 Sem KR20 Supply NOVEMBER-2025 Examination Results',
      date: '26/12/2026',
      revaluationDeadline: '27-12-2026'
    },
    {
      id: 'btech4-sem1-kr21-supply',
      title: 'B.Tech 4 Year 1 Sem KR21 Supply NOVEMBER-2025 Examination Results',
      date: '26/12/2026',
      revaluationDeadline: '27-12-2026'
    },
    {
      id: 'btech4-sem1-kr23-regular',
      title: 'B.Tech 4 Year 1 Sem KR23 Regular NOVEMBER-2025 Examination Results',
      date: '26/12/2026',
      revaluationDeadline: '27-12-2026'
    },
    {
      id: 'btech1-sem2-rkr21-supply-revaluation',
      title: 'B.Tech 1 Year 2 Sem RKR21 Supply July-2025 Examination Revaluation Results',
      date: '01/11/2025',
      revaluationDeadline: '01-02-2026'
    },
    {
      id: 'btech1-sem1-kr23-supply-august',
      title: 'B.Tech 1 Year 1 Sem KR23 Supply August-2025 Examination Revaluation Results',
      date: '01/11/2025',
      revaluationDeadline: '01-02-2026'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Main Content */}
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Alert Banner */}
          <div className="mb-8 bg-red-50 border-l-4 border-red-500 p-4 rounded flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-700 font-medium">
              Last Date to apply for Revaluation: <span className="font-bold">01-02-2026</span>
            </p>
          </div>

          {/* Results List */}
          <div className="space-y-0">
            {examResults.map((exam, index) => (
              <Link href={`/results/${exam.id}`} key={exam.id}>
                <div className={`flex items-center justify-between p-6 border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                  <div className="flex items-start gap-6 flex-1">
                    <Megaphone className="w-8 h-8 text-yellow-500 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-blue-600 font-semibold text-lg hover:underline mb-2">
                        {exam.title}
                      </h3>
                      <div className="flex items-center gap-2 text-red-600 text-sm">
                        <AlertCircle className="w-4 h-4" />
                        <span>Last Date to apply for Revaluation: <span className="font-semibold">{exam.revaluationDeadline}</span></span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-green-600 text-white rounded-full px-4 py-2 flex items-center gap-2 whitespace-nowrap flex-shrink-0 ml-4">
                    <Calendar className="w-4 h-4" />
                    <span className="font-semibold">{exam.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-200 py-4 text-center text-sm text-gray-600">
        Copyright © 2026 <a href="#" className="text-blue-600 hover:underline">Teleparadigm Networks</a>
      </footer>
    </div>
  );
}
