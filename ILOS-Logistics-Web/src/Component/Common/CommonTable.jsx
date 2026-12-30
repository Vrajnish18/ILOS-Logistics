import { useState } from "react";
import Icon from "../UI/Icons";

const DEFAULT_PAGE_SIZE_OPTIONS = [10, 25, 50];

function getColumnDetails(column) {
  if (typeof column === "string") {
    return { label: column, accessor: column, render: undefined };
  }

  const accessor =
    column.accessor ?? column.key ?? column.label ?? column.header;

  return {
    label: column.label ?? column.header ?? accessor,
    accessor,
    render: column.render,
  };
}

function getCellValue(row, accessor) {
  if (!row || accessor == null) return undefined;
  if (Object.prototype.hasOwnProperty.call(row, accessor)) return row[accessor];

  const normalizedAccessor = String(accessor)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const matchingKey = Object.keys(row).find(
    (key) => key.toLowerCase().replace(/[^a-z0-9]/g, "") === normalizedAccessor,
  );

  return matchingKey ? row[matchingKey] : undefined;
}

export default function CommonTable({
  columns = [],
  data = [],
  actions = {},
  onEdit,
  onDelete,
  onView,
  loading = false,
  pagination = {},
  getRowKey,
  emptyMessage = "No records found.",
  children,
}) {
  const [uncontrolledPage, setUncontrolledPage] = useState(1);
  const [uncontrolledPageSize, setUncontrolledPageSize] = useState(10);

  const pageSize = pagination.pageSize ?? uncontrolledPageSize;
  const currentPage = pagination.currentPage ?? uncontrolledPage;
  const totalItems = pagination.totalItems ?? data.length;
  const pageCount = Math.max(1, Math.ceil(totalItems / pageSize));
  const visiblePage = Math.min(Math.max(currentPage, 1), pageCount);
  const hasActions = actions.view || actions.edit || actions.delete;
  const columnCount = columns.length + Number(Boolean(hasActions));
  const pageSizeOptions =
    pagination.pageSizeOptions ?? DEFAULT_PAGE_SIZE_OPTIONS;

  const rows = pagination.serverSide
    ? data
    : data.slice((visiblePage - 1) * pageSize, visiblePage * pageSize);

  const changePage = (nextPage) => {
    const safePage = Math.min(Math.max(nextPage, 1), pageCount);
    if (pagination.onPageChange) {
      pagination.onPageChange(safePage);
    } else {
      setUncontrolledPage(safePage);
    }
  };

  const changePageSize = (event) => {
    const nextPageSize = Number(event.target.value);
    if (pagination.onPageSizeChange) {
      pagination.onPageSizeChange(nextPageSize);
    } else {
      setUncontrolledPageSize(nextPageSize);
    }
    changePage(1);
  };

  const rowActionButtons = [
    { key: "view", enabled: actions.view, handler: onView, icon: "Eye" },
    { key: "edit", enabled: actions.edit, handler: onEdit, icon: "Pencil" },
    {
      key: "delete",
      enabled: actions.delete,
      handler: onDelete,
      icon: "Trash2",
    },
  ];

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {children && (
        <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          {children}
        </div>
      )}
      <div className="w-full overflow-x-auto scrollbar-thin">
        <table
          className="w-full min-w-[720px] border-collapse text-left"
          aria-busy={loading}
        >
          <thead>
            <tr className="bg-slate-50">
              {columns.map((column, index) => {
                const { label } = getColumnDetails(column);
                return (
                  <th
                    key={`${label}-${index}`}
                    scope="col"
                    className="whitespace-nowrap px-4 py-3 text-left text-sm font-semibold tracking-wide text-slate-600"
                  >
                    {label}
                  </th>
                );
              })}
              {hasActions && (
                <th
                  scope="col"
                  className="w-[130px] whitespace-nowrap px-4 py-3 text-left text-sm font-semibold tracking-wide text-slate-600"
                >
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  className="px-4 py-12 text-center text-slate-500"
                  colSpan={columnCount || 1}
                >
                  <span
                    className="inline-flex items-center gap-2 text-sm"
                    role="status"
                  >
                    <Icon
                      name="LoaderCircle"
                      size={18}
                      className="animate-spin text-primary"
                    />
                    Loading data...
                  </span>
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td
                  className="px-4 py-12 text-center text-slate-500"
                  colSpan={columnCount || 1}
                >
                  <span className="inline-flex flex-col items-center gap-2">
                    <Icon name="Inbox" size={22} className="text-slate-400" />
                    <span className="text-sm">{emptyMessage}</span>
                  </span>
                </td>
              </tr>
            ) : (
              rows.map((row, rowIndex) => {
                const absoluteIndex = (visiblePage - 1) * pageSize + rowIndex;
                const rowKey =
                  getRowKey?.(row, absoluteIndex) ??
                  row.id ??
                  row._id ??
                  absoluteIndex;

                return (
                  <tr
                    key={rowKey}
                    className="border-b border-slate-100 transition-colors last:border-b-0 hover:bg-slate-50/70"
                  >
                    {columns.map((column, columnIndex) => {
                      const { accessor, render } = getColumnDetails(column);
                      const value = getCellValue(row, accessor);
                      return (
                        <td
                          key={`${accessor}-${columnIndex}`}
                          className="whitespace-nowrap px-4 py-3 text-sm text-slate-700"
                        >
                          {render
                            ? render(row, absoluteIndex, value)
                            : (value ?? "—")}
                        </td>
                      );
                    })}
                    {hasActions && (
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {rowActionButtons.map(
                            ({ key, enabled, handler, icon }) =>
                              enabled && (
                                <button
                                  key={key}
                                  type="button"
                                  className="flex p-[5px] rounded-[5px] bg-transparent border-none text-[var(--color-slate-600)] hover:bg-[#edf4f8] hover:text-(--color-primary) transition-colors"
                                  aria-label={`${key} row`}
                                  title={key[0].toUpperCase() + key.slice(1)}
                                  disabled={loading || !handler}
                                  onClick={() => handler?.(row, absoluteIndex)}
                                >
                                  <Icon name={icon} size={18}  />
                                </button>
                              ),
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-stretch justify-between gap-4 border-t border-slate-200 bg-white px-4 py-4 text-sm text-slate-500 sm:flex-row sm:items-center">
        <span className="text-sm">
          Showing {totalItems === 0 ? 0 : (visiblePage - 1) * pageSize + 1}–
          {Math.min(visiblePage * pageSize, totalItems)} of {totalItems}
        </span>
        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          <label className="flex items-center gap-2 whitespace-nowrap text-sm text-slate-600">
            Rows per page
            <select
              value={pageSize}
              onChange={changePageSize}
              disabled={loading}
              aria-label="Rows per page"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {pageSizeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            disabled={loading || visiblePage <= 1}
            onClick={() => changePage(visiblePage - 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon name="ChevronLeft" size={16} />
            Previous
          </button>
          <span className="px-1 text-sm font-medium text-slate-600">
            Page {visiblePage} of {pageCount}
          </span>
          <button
            type="button"
            disabled={loading || visiblePage >= pageCount}
            onClick={() => changePage(visiblePage + 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
            <Icon name="ChevronRight" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
