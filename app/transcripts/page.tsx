import { ClipboardList } from 'lucide-react';

export default function TranscriptsPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="bg-white rounded-lg shadow overflow-hidden">

        <div className="bg-gradient-to-r from-amber-500 to-teal-700 text-white px-5 py-4 flex items-center gap-3">
          <ClipboardList className="w-5 h-5" />
          Transcripts
        </div>

        <div className="p-10 text-center">
          <ClipboardList className="w-12 h-12 mx-auto text-gray-400 mb-4" />

          <h2 className="text-xl font-semibold text-gray-900">
            Academic Transcripts
          </h2>

          <p className="text-gray-500 mt-3">
            Transcript services are unavailable in this demo.
          </p>
        </div>

      </div>
    </main>
  );
}