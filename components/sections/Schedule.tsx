import { schedule } from '@/lib/data'

export default function Schedule() {
  return (
    <section id="schedule" className="bg-white py-20 px-4 relative overflow-hidden">
      {/* Decorative cyan corner brackets */}
      <div className="absolute top-8 left-8 w-12 h-12 border-t-4 border-l-4 border-[#00E5FF] opacity-60" />
      <div className="absolute top-8 right-8 w-12 h-12 border-t-4 border-r-4 border-[#00E5FF] opacity-60" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-b-4 border-l-4 border-[#00E5FF] opacity-60" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b-4 border-r-4 border-[#00E5FF] opacity-60" />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="section-title text-4xl sm:text-5xl text-black mb-3">
            Drift Schedule (January)
          </h2>
        </div>

        {/* Table */}
        <div className="bg-black rounded-xl border-2 border-[#00E5FF] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-[#00E5FF]">
                {['Date', 'Day', 'Morning (9AM)', 'Afternoon (1PM)'].map((col) => (
                  <th
                    key={col}
                    className="py-4 px-4 sm:px-6 text-black font-black uppercase tracking-wider text-sm text-left"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {schedule.map((row, i) => (
                <tr key={i} className="border-t border-gray-700">
                  <td
                    className="py-4 px-4 sm:px-6 text-white font-bold text-sm"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {row.date}
                  </td>
                  <td
                    className="py-4 px-4 sm:px-6 text-gray-400 text-sm"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {row.day}
                  </td>
                  <td className="py-4 px-4 sm:px-6">
                    <span
                      className={`text-sm font-semibold ${row.morning === 'Drift session' ? 'text-white' : 'text-gray-500'}`}
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {row.morning}
                    </span>
                  </td>
                  <td className="py-4 px-4 sm:px-6">
                    <span
                      className={`text-sm font-semibold ${row.afternoon === 'Drift session' ? 'text-white' : 'text-gray-500'}`}
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {row.afternoon}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Note */}
        <p
          className="text-center text-gray-400 text-sm mt-4"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Sessions run 09:00–12:00 and 13:00–16:00
        </p>
      </div>
    </section>
  )
}
