export default function Table({ columns, data, className = '' }) {
  return (
    <div className={`bg-white rounded-2xl shadow-lg border border-secondary-200 overflow-hidden ${className}`}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-secondary-50 to-primary-50 border-b border-secondary-200">
            <tr>
              {columns.map((col) => (
                <th 
                  key={col} 
                  className="px-6 py-4 text-left text-xs font-semibold text-secondary-700 uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-secondary-200">
            {data.map((row, i) => (
              <tr 
                key={i} 
                className="hover:bg-primary-50 transition-colors duration-150 even:bg-secondary-50/30"
              >
                {columns.map((col) => (
                  <td 
                    key={col} 
                    className="px-6 py-4 whitespace-nowrap text-sm text-secondary-900"
                  >
                    {row[col]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {data.length === 0 && (
        <div className="text-center py-12">
          <div className="text-secondary-400 text-5xl mb-4">📋</div>
          <p className="text-secondary-500 font-medium">No data available</p>
          <p className="text-secondary-400 text-sm mt-1">There are no records to display</p>
        </div>
      )}
    </div>
  );
}