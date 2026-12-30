import { useMemo, useState } from "react";
import Button from "../../Component/UI/Button";
import Icon from "../../Component/UI/Icons";
import Modal from "../../Component/UI/Modal";
import StatusBadge from "../../Component/UI/StatusBadge";
import CommonPageHeader from "../../Component/Common/CommonPageHeader";
import CommonTable from "../../Component/Common/CommonTable";
import StatCard from "../../Component/UI/StatCard";

const INITIAL_RECORDS = [
  {
    id: "custom-1",
    srNo: 1,
    code: "CT-001",
    name: "North Region Depot",
    status: "Active",
  },
  {
    id: "custom-2",
    srNo: 2,
    code: "CT-002",
    name: "Central Distribution Hub",
    status: "Pending",
  },
];

const COLUMNS = [
  { label: "Sr No", accessor: "srNo" },
  { label: "Code", accessor: "code" },
  { label: "Name", accessor: "name" },
  {
    label: "Status",
    accessor: "status",
    render: (_row, _index, value) => <StatusBadge status={value} />,
  },
];

export default function CustomTestModulePage() {
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [search, setSearch] = useState("");
  const [modalMode, setModalMode] = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const filteredRecords = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    if (!normalizedSearch) return records;

    return records.filter((record) =>
      [record.code, record.name, record.status]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [records, search]);

  const closeModal = () => {
    setModalMode(null);
    setSelectedRecord(null);
  };

  const openCreate = () => {
    setSelectedRecord(null);
    setModalMode("create");
  };

  const openEdit = (record) => {
    setSelectedRecord(record);
    setModalMode("edit");
  };

  const openView = (record) => {
    setSelectedRecord(record);
    setModalMode("view");
  };

  const saveRecord = (event) => {
    event.preventDefault();
    const formData = Object.fromEntries(new FormData(event.currentTarget));

    if (modalMode === "edit" && selectedRecord) {
      setRecords((currentRecords) =>
        currentRecords.map((record) =>
          record.id === selectedRecord.id ? { ...record, ...formData } : record,
        ),
      );
    } else {
      setRecords((currentRecords) => [
        {
          id: `custom-${Date.now()}`,
          srNo: currentRecords.length + 1,
          ...formData,
        },
        ...currentRecords,
      ]);
    }

    closeModal();
  };

  const deleteRecord = (record) => {
    if (window.confirm(`Delete "${record.name}"?`)) {
      setRecords((currentRecords) =>
        currentRecords.filter((item) => item.id !== record.id),
      );
    }
  };

  return (
    <div className="space-y-5">
      <CommonPageHeader
        rightContent={
          <Button icon="Plus" onClick={openCreate}>
            Add record
          </Button>
        }
      />

      <div className="grid grid-cols-3 gap-[14px] mb-[18px] max-[600px]:grid-cols-2 max-[600px]:gap-[9px] [&>*:last-child]:max-[600px]:col-span-full">
        <StatCard
          compact
          label={`Total ${records.length}`}
          value={String(records.length + 126)}
          change="+8.4% this month"
          icon={"Database"}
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

      <CommonTable
        columns={COLUMNS}
        data={filteredRecords}
        actions={{ view: true, edit: true, delete: true }}
        onView={openView}
        onEdit={openEdit}
        onDelete={deleteRecord}
        getRowKey={(record) => record.id}
      >
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-800 mb-[5px]">
              Test module records
            </h2>
            <p className="text-sm text-slate-500">
              Search, view, edit, or remove records.
            </p>
          </div>
          <label className="relative w-full sm:max-w-xs">
            <Icon
              name="Search"
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search records..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
            />
          </label>
        </div>
      </CommonTable>

      <Modal
        open={Boolean(modalMode)}
        onClose={closeModal}
        title={
          modalMode === "view"
            ? "Record details"
            : modalMode === "edit"
              ? "Edit record"
              : "Add record"
        }
        footer={
          modalMode === "view" ? (
            <Button variant="outline" onClick={closeModal}>
              Close
            </Button>
          ) : (
            <>
              <Button variant="ghost" onClick={closeModal}>
                Cancel
              </Button>
              <Button type="submit" form="custom-test-record-form">
                {modalMode === "edit" ? "Save changes" : "Add record"}
              </Button>
            </>
          )
        }
      >
        {modalMode === "view" && selectedRecord ? (
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-slate-500">Code</dt>
              <dd className="mt-1 font-medium text-slate-800">
                {selectedRecord.code}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">Name</dt>
              <dd className="mt-1 font-medium text-slate-800">
                {selectedRecord.name}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">Status</dt>
              <dd className="mt-1">
                <StatusBadge status={selectedRecord.status} />
              </dd>
            </div>
          </dl>
        ) : (
          <form
            id="custom-test-record-form"
            className="grid grid-cols-2 gap-4"
            onSubmit={saveRecord}
          >
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Code
              <input
                name="code"
                required
                defaultValue={selectedRecord?.code ?? ""}
                placeholder="CT-003"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Name
              <input
                name="name"
                required
                defaultValue={selectedRecord?.name ?? ""}
                placeholder="Distribution center"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Status
              <select
                name="status"
                defaultValue={selectedRecord?.status ?? "Active"}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
              >
                <option>Active</option>
                <option>Pending</option>
                <option>Inactive</option>
              </select>
            </label>
          </form>
        )}
      </Modal>
    </div>
  );
}
