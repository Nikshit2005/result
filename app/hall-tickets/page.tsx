import { Ticket, CalendarDays, Megaphone } from 'lucide-react';

const exams = [
  'B.Tech 2 Year 2 Sem RKR21 Supply',
  'B.Tech 2 Year 1 Sem KR24 Supply',
  'B.Tech 2 Year 2 Sem KR24 Supply',
  'B.Tech 2 Year 2 Sem KR23 Supply',
  'B.Tech 2 Year 1 Sem KR23 Supply',
  'B.Tech 2 Year 2 Sem KR21 Supply',
  'B.Tech 2 Year 2 Sem KR20 Supply',
  'B.Tech 2 Year 1 Sem RKR21 Supply',
];

export default function HallTicketsPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="bg-white rounded-lg shadow overflow-hidden">

        <div className="bg-gradient-to-r from-amber-500 to-teal-700 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Ticket className="w-5 h-5" />
            <span>Hall Ticket Download</span>
          </div>
          <span className="text-xs">
            Sample examinations
          </span>
        </div>

        <div className="p-5 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="p-4 text-left">
                  Exam Name
                </th>
                <th className="p-4 text-left w-64">
                  Published On
                </th>
              </tr>
            </thead>

            <tbody>
              {exams.map((exam, index) => (
                <tr
                  key={index}
                  className="odd:bg-gray-100 even:bg-white border border-gray-200"
                >
                  <td className="px-5 py-6">
                    <div className="flex items-center gap-4">
                      <Megaphone className="w-9 h-9 text-amber-500" />

                      <span className="text-blue-600 italic font-semibold">
                        {exam} December-2026
                        Examination Hall Tickets
                      </span>
                    </div>
                  </td>

                  <td className="text-center border-l border-gray-200">
                    <span className="inline-flex items-center gap-2 bg-blue-600 text-white rounded-full px-3 py-2 text-xs font-bold">
                      <CalendarDays className="w-4 h-4" />
                      21/12/2026
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}