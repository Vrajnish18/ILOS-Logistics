import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MODULES } from "../../utils/constants";
import { makeRows } from "../../Mocks/data";
import Icon from "../../Component/UI/Icons";
import Button from "../../Component/UI/Button";
import StatusBadge from "../../Component/UI/StatusBadge";
import Modal from "../../Component/UI/Modal";
import StatCard from "../../Component/UI/StatCard";
import CommonPageHeader from "../../Component/Common/CommonPageHeader";

const FORM_INPUT_CLS =
  "w-full border border-[#dfe6ec] rounded-[7px] bg-white p-[10px] text-[14px] text-[#253d55] outline-none transition-all duration-200 focus:border-[#75a9d0] focus:shadow-[0_0_0_3px_rgba(40,119,184,0.09)]";

export default function ModulePage() {
  const { slug } = useParams();
  const module = MODULES.find((m) => m.slug === slug);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [modal, setModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState(() => (module ? makeRows(module) : []));

  const filtered = useMemo(
    () =>
      rows.filter(
        (r) =>
          Object.values(r)
            .join(" ")
            .toLowerCase()
            .includes(query.toLowerCase()) &&
          (status === "All statuses" ||
            Object.entries(r).some(
              ([k, v]) => /status/i.test(k) && v === status,
            )),
      ),
    [rows, query, status],
  );

  if (!module)
    return (
      <div className="min-h-[65vh] grid place-content-center text-center text-[#8a98a6] gap-[12px]">
        <Icon name="FileQuestion" size={32} />
        <h2 className="text-[#1a3855] m-0">Module not found</h2>
        <Link to="/app">Return to dashboard</Link>
      </div>
    );

  const save = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (selected)
      setRows((prev) =>
        prev.map((r) => (r._id === selected._id ? { ...r, ...data } : r)),
      );
    else
      setRows((prev) => [{ _id: `${slug}-${Date.now()}`, ...data }, ...prev]);
    setModal(false);
    setSelected(null);
  };

  const remove = (id) => {
    if (window.confirm("Delete this demo record?"))
      setRows((prev) => prev.filter((r) => r._id !== id));
  };

  const openEdit = (row) => {
    setSelected(row);
    setModal(true);
  };

  const headers = module.fields;

  return (
    <div>
      <CommonPageHeader
        rightContent={
          <>
            <Button variant="outline" icon="Download">
              Export
            </Button>
            <Button
              icon="Plus"
              onClick={() => {
                setSelected(null);
                setModal(true);
              }}
            >
              Create {module.name.replace(/s$/, "")}
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-3 gap-[14px] mb-[18px] max-[600px]:grid-cols-2 max-[600px]:gap-[9px] [&>*:last-child]:max-[600px]:col-span-full">
        <StatCard
          compact
          label={`Total ${module.name}`}
          value={String(rows.length + 126)}
          change="+8.4% this month"
          icon={module.icon}
        />
        <StatCard
          compact
          label="Active records"
          value="118"
          change="Across all branches"
          icon="CheckCircle2"
        />
        <StatCard
          compact
          label="Needs attention"
          value="08"
          change="Review required"
          tone="negative"
          icon="AlertTriangle"
        />
      </div>

      <section className="bg-white border border-[#e8edf1] rounded-[10px] min-w-0 shadow-[0_2px_8px_rgba(25,49,75,0.018)] pt-[19px] px-0 pb-0">
        <div className="flex justify-between items-center gap-[15px] px-[19px] pb-[16px] max-[600px]:block">
          <div>
            <h3 className="font-display font-bold text-[14px] text-[#1d3a57] mt-0 mx-0 mb-[5px]">
              {module.name} directory
            </h3>
            <p className="text-[14px] text-[#8a97a5] m-0">
              Search, filter and manage workspace records.
            </p>
          </div>
          <div className="flex items-center gap-[8px] max-[600px]:mt-[13px] max-[600px]:flex-wrap">
            <label className="h-[32px] w-[190px] border border-[#e5ebf0] rounded-[6px] flex items-center gap-[7px] px-[9px] text-[#93a0ad] max-[600px]:flex-1 max-[600px]:min-w-[130px]">
              <Icon name="Search" size={15} />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search records..."
                className="border-0 outline-none w-full text-[14px]"
              />
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="border border-[#e5ebf0] rounded-[6px] px-[9px] py-[7px] text-[14px] text-[#64768a] bg-white"
            >
              <option>All statuses</option>
              {[
                "In Transit",
                "Delivered",
                "Booked",
                "Delayed",
                "Confirmed",
                "Pending",
                "Active",
                "Trial",
                "Suspended",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
            <button
              type="button"
              className="w-[36px] h-[36px] border border-transparent bg-transparent text-[#607187] rounded-[8px] inline-grid place-items-center hover:bg-[#f1f5f8] hover:border-[#e5ebf0]"
              title="More filters"
            >
              <Icon name="SlidersHorizontal" />
            </button>
          </div>
        </div>

        <div className="overflow-auto w-full">
          <table className="border-collapse w-full min-w-[720px] text-left">
            <thead>
              <tr>
                {headers.map((h) => (
                  <th
                    key={h}
                    className="text-[14px] tracking-[0.35px] uppercase text-[#4f575f] bg-[#f8fafb] px-[14px] py-[12px] font-semibold whitespace-nowrap border-y border-[#edf1f4]"
                  >
                    {h}
                  </th>
                ))}
                <th className="w-[100px] text-[14px] tracking-[0.35px] uppercase text-[#4f575f] bg-[#f8fafb] px-[14px] py-[12px] font-semibold whitespace-nowrap border-y border-[#edf1f4]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice((page - 1) * 10, page * 10).map((row) => (
                <tr
                  key={row._id}
                  className="hover:bg-[#fbfcfd] last:[&>td]:border-b-0"
                >
                  {headers.map((h) => (
                    <td
                      key={h}
                      className="text-[14px] text-[#607287] px-[14px] py-[13px] border-b border-[#f0f3f6] whitespace-nowrap"
                    >
                      {/status/i.test(h) ? (
                        <StatusBadge status={row[h]} />
                      ) : (
                        <span
                          className={
                            /id|no\./i.test(h)
                              ? "text-[#2d6f9f] font-bold"
                              : ""
                          }
                        >
                          {row[h]}
                        </span>
                      )}
                    </td>
                  ))}
                  <td className="text-[14px] text-[#607287] px-[14px] py-[13px] border-b border-[#f0f3f6] whitespace-nowrap">
                    <div className="flex gap-[3px]">
                      <button
                        type="button"
                        title="View details"
                        onClick={() => openEdit(row)}
                        className="w-[26px] h-[26px] border-0 bg-transparent text-[#8292a1] rounded-[5px] grid place-items-center hover:bg-[#edf4f8] hover:text-primary"
                      >
                        <Icon name="Eye" size={15} />
                      </button>
                      <button
                        type="button"
                        title="Edit"
                        onClick={() => openEdit(row)}
                        className="w-[26px] h-[26px] border-0 bg-transparent text-[#8292a1] rounded-[5px] grid place-items-center hover:bg-[#edf4f8] hover:text-primary"
                      >
                        <Icon name="Pencil" size={15} />
                      </button>
                      <button
                        type="button"
                        title="Delete demo record"
                        onClick={() => remove(row._id)}
                        className="w-[26px] h-[26px] border-0 bg-transparent text-[#8292a1] rounded-[5px] grid place-items-center hover:bg-[#edf4f8] hover:text-primary"
                      >
                        <Icon name="Trash2" size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center p-[35px] text-[#94a0ac] text-[14px]">
              No records match your search.
            </div>
          )}
        </div>

        <div className="flex justify-between items-center px-[19px] py-[13px] border-t border-[#edf1f4] text-[#8b98a5] text-[14px] max-[600px]:p-[12px]">
          <span className="max-[600px]:text-[14px]">
            Showing{" "}
            {filtered.length
              ? Math.min((page - 1) * 10 + 1, filtered.length)
              : 0}
            –{Math.min(page * 10, filtered.length)} of {filtered.length} records
          </span>
          <div className="flex gap-[6px]">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="border border-[#e3e9ee] rounded-[5px] bg-white px-[9px] py-[6px] text-[#607287] text-[14px] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page * 10 >= filtered.length}
              onClick={() => setPage((p) => p + 1)}
              className="border border-[#e3e9ee] rounded-[5px] bg-white px-[9px] py-[6px] text-[#607287] text-[14px] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </section>

      <div className="flex items-center gap-[8px] text-[#8b98a5] text-[14px] my-[13px] bg-[#eef5f9] px-[14px] py-[12px] rounded-[7px] leading-[1.6]">
        <Icon
          name="Info"
          size={15}
          className="text-[#4f8bb4] shrink-0"
        />
        <span>
          These are isolated mock records. When the real <b>{module.name}</b>{" "}
          API is ready, connect{" "}
          <code className="bg-[#e0ebf2] px-[4px] py-[2px] rounded-[3px] text-[#346b90]">
            src/APIs/modules/{slug}Api.js
          </code>{" "}
          and remove this module’s mock data.
        </span>
      </div>

      <Modal
        open={modal}
        onClose={() => {
          setModal(false);
          setSelected(null);
        }}
        title={selected ? `Update ${module.name}` : `Create ${module.name}`}
        footer={
          <>
            <Button variant="ghost" onClick={() => setModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={() =>
                document.getElementById("module-record-form").requestSubmit()
              }
            >
              {selected ? "Save changes" : "Create record"}
            </Button>
          </>
        }
      >
        <form
          id="module-record-form"
          className="grid grid-cols-2 gap-[17px] max-[600px]:grid-cols-1"
          onSubmit={save}
        >
          {headers
            .filter((h) => !/status/i.test(h))
            .map((h, i) => (
              <label
                key={h}
                className="text-[14px] text-black grid gap-[7px]"
              >
                {h}
                <input
                  name={h}
                  defaultValue={selected?.[h] || ""}
                  placeholder={`Enter ${h.toLowerCase()}`}
                  required={i === 0}
                  className={FORM_INPUT_CLS}
                />
              </label>
            ))}
          <label className="text-[14px] text-black grid gap-[7px]">
            Status
            <select
              name={headers.find((h) => /status/i.test(h)) || "Status"}
              defaultValue={
                selected?.[headers.find((h) => /status/i.test(h))] || "Pending"
              }
              className={FORM_INPUT_CLS}
            >
              {[
                "Pending",
                "Confirmed",
                "Booked",
                "In Transit",
                "Delivered",
                "Delayed",
                "Active",
                "Inactive",
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </form>
      </Modal>
    </div>
  );
}
