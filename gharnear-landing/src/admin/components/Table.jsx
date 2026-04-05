function Table({ columns, data, onEdit, onDelete, onAction }) {
  return (
    <div className="table-container">
      <table className="admin-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            {(onEdit || onDelete || onAction) && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((row, idx) => (
              <tr key={idx}>
                {columns.map((col) => (
                  <td key={col.key}>
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                {(onEdit || onDelete || onAction) && (
                  <td className="action-cell">
                    {onEdit && (
                      <button 
                        className="btn-edit"
                        onClick={() => onEdit(row)}
                        title="Edit"
                      >
                        ✎
                      </button>
                    )}
                    {onAction && (
                      <button 
                        className="btn-action"
                        onClick={() => onAction(row)}
                        title="Action"
                      >
                        ⚡
                      </button>
                    )}
                    {onDelete && (
                      <button 
                        className="btn-delete"
                        onClick={() => {
                          if(window.confirm("Are you sure?")) {
                            onDelete(row)
                          }
                        }}
                        title="Delete"
                      >
                        🗑
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length + (onEdit || onDelete || onAction ? 1 : 0)} className="empty-cell">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Table
