import { Bell } from 'lucide-react';

export default function NotificationsPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="bg-white rounded-lg shadow overflow-hidden">

        <div className="bg-gradient-to-r from-amber-500 to-teal-700 text-white px-5 py-4 flex items-center gap-3">
          <Bell className="w-5 h-5" />
          Notifications
        </div>

        <div className="p-5">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="p-4 text-left">
                  Notification
                </th>
                <th className="p-4 text-center w-64">
                  Published On
                </th>
              </tr>
            </thead>

            <tbody>
              <tr className="bg-gray-100 border border-gray-200">
                <td className="p-6 text-gray-900">
                  No notifications available.
                </td>
                <td className="p-6 text-center">
                  —
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </main>
  );
}