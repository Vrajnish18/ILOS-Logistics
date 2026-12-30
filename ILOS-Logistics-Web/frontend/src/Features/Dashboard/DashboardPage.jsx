import { Link } from "react-router-dom";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import Icon from "../../Component/UI/Icons";
import StatCard from "../../Component/UI/StatCard";
import StatusBadge from "../../Component/UI/StatusBadge";
import Button from "../../Component/UI/Button";
import { overviewStats, shipments, activity } from "../../Mocks/data";

const trend = [
  { day: "Mon", orders: 68, delivered: 51 },
  { day: "Tue", orders: 82, delivered: 65 },
  { day: "Wed", orders: 74, delivered: 59 },
  { day: "Thu", orders: 96, delivered: 78 },
  { day: "Fri", orders: 88, delivered: 72 },
  { day: "Sat", orders: 108, delivered: 90 },
  { day: "Sun", orders: 92, delivered: 81 },
];

const ACTIVITY_DOT_STYLES = {
  success: "bg-[#1ba58b] shadow-[0_0_0_4px_#eaf7f3]",
  warning: "bg-[#d59a35] shadow-[0_0_0_4px_#fff6e8]",
  info: "bg-[#3d8bbd] shadow-[0_0_0_4px_#edf5fa]",
};

function PageHeading() {
  return (
    <div className="flex justify-between items-end gap-[20px] mb-[25px] max-[600px]:block">
      <div>
        <span className="text-[14px] tracking-[1.35px] font-bold text-[#525f6d]">
          MONDAY, 03 DECEMBER 2026
        </span>
        <h1 className="text-[27px] text-[#183653] my-[7px] max-[600px]:text-[24px]">
          Good morning, Admin{" "}
          <span className="text-[20px] text-[#d3a84e]">✦</span>
        </h1>
        <p className="text-[14px] text-[#8190a0] m-0 leading-[1.6]">
          Here’s what’s happening across your logistics network today.
        </p>
      </div>
      <div className="flex gap-[8px] max-[600px]:mt-[16px]">
        <Button variant="outline" icon="Download">
          Export report
        </Button>
        <Button
          icon="Plus"
          onClick={() => (window.location.href = "/app/orders")}
        >
          Create order
        </Button>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div>
      <PageHeading />

      <div className="grid grid-cols-4 gap-[14px] mb-[18px] max-[600px]:grid-cols-2 max-[600px]:gap-[9px]">
        {overviewStats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="grid gap-[16px] mb-[16px] grid-cols-[1.35fr_0.9fr] max-[1100px]:grid-cols-2 max-[850px]:grid-cols-1">
        <section className="bg-white border border-[#e8edf1] rounded-[10px] min-w-0 shadow-[0_2px_8px_rgba(25,49,75,0.018)] p-[19px] max-[600px]:p-[15px]">
          <div className="flex justify-between items-start gap-[12px] mb-[14px]">
            <div>
              <h3 className="font-display font-bold text-[14px] text-[#1d3a57] mt-0 mx-0 mb-[5px]">
                Shipment performance
              </h3>
              <p className="text-[14px] text-[#8a97a5] m-0">
                Order volume and successful deliveries
              </p>
            </div>
            <select
              defaultValue="7 days"
              className="border border-[#e5ebf0] rounded-[6px] px-[9px] py-[7px] text-[14px] text-[#64768a] bg-white"
            >
              <option>7 days</option>
              <option>30 days</option>
              <option>90 days</option>
            </select>
          </div>
          <div className="flex gap-[16px] text-[14px] text-[#7d8c9b] mt-[14px] mb-[4px]">
            <span className="flex items-center gap-[6px]">
              <i className="w-[7px] h-[7px] rounded-full bg-[#3479b8]" /> Orders
            </span>
            <span className="flex items-center gap-[6px]">
              <i className="w-[7px] h-[7px] rounded-full bg-[#21a38a]" />{" "}
              Delivered
            </span>
          </div>
          <div className="h-[205px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend}>
                <defs>
                  <linearGradient id="ordersFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3479b8" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#3479b8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#edf1f5" vertical={false} />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8995a4", fontSize: 14 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8995a4", fontSize: 14 }}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="orders"
                  stroke="#3479b8"
                  strokeWidth={2.5}
                  fill="url(#ordersFill)"
                />
                <Area
                  type="monotone"
                  dataKey="delivered"
                  stroke="#21a38a"
                  strokeWidth={2.5}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-white border border-[#e8edf1] rounded-[10px] min-w-0 shadow-[0_2px_8px_rgba(25,49,75,0.018)] p-[19px] max-[600px]:p-[15px]">
          <div className="flex justify-between items-start gap-[12px] mb-[14px]">
            <div>
              <h3 className="font-display font-bold text-[14px] text-[#1d3a57] mt-0 mx-0 mb-[5px]">
                Network overview
              </h3>
              <p className="text-[14px] text-[#8a97a5] m-0">
                Active fleet distribution
              </p>
            </div>
            <button
              type="button"
              className="w-[36px] h-[36px] border border-transparent bg-transparent text-[#607187] rounded-[8px] inline-grid place-items-center hover:bg-[#f1f5f8] hover:border-[#e5ebf0]"
            >
              <Icon name="MoreHorizontal" />
            </button>
          </div>
          <div className="h-[205px] relative overflow-hidden rounded-[7px] bg-[#f4f7f8] mb-[13px]">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(177,193,203,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(177,193,203,0.16)_1px,transparent_1px)] bg-[length:25px_25px]" />
            <svg
              viewBox="0 0 420 240"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
            >
              <path
                d="M40 175 C100 30 170 220 220 90 S330 35 380 130"
                fill="none"
                stroke="#4388bd"
                strokeWidth="2.5"
                strokeDasharray="6 5"
              />
              <path
                d="M70 65 C140 120 230 30 350 185"
                fill="none"
                stroke="#20a58b"
                strokeWidth="2"
                strokeDasharray="4 6"
              />
            </svg>
            {[
              [13, 68, "Ahmedabad"],
              [51, 38, "Delhi"],
              [77, 70, "Mumbai"],
              [56, 82, "Pune"],
              [83, 40, "Jaipur"],
            ].map(([x, y, n]) => (
              <div
                className="absolute z-[1] flex items-center gap-[4px] -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
                key={n}
                title={n}
              >
                <i className="w-[8px] h-[8px] bg-primary border-2 border-white rounded-full shadow-[0_1px_4px_#9eafbd]" />
                <span className="text-[14px] text-[#63778a] bg-white/85 px-[4px] py-[3px] rounded-[3px]">
                  {n}
                </span>
              </div>
            ))}
          </div>
          <div className="flex gap-[15px] text-[14px] text-[#8795a3] mb-[12px]">
            <span className="flex items-center gap-[6px]">
              <i className="w-[7px] h-[7px] rounded-full bg-primary" /> 42
              active vehicles
            </span>
            <span className="flex items-center gap-[6px]">
              <i className="w-[7px] h-[7px] rounded-full bg-[#20a58b]" /> 18
              hubs
            </span>
          </div>
          <Link
            className="inline-flex items-center gap-[7px] text-[#2778b7] text-[14px] font-bold mt-[8px]"
            to="/app/shipments"
          >
            Open live tracking <Icon name="ArrowUpRight" size={15} />
          </Link>
        </section>
      </div>

      <div className="grid gap-[16px] mb-[16px] grid-cols-[1.35fr_0.9fr] max-[1100px]:grid-cols-2 max-[850px]:grid-cols-1">
        <section className="bg-white border border-[#e8edf1] rounded-[10px] min-w-0 shadow-[0_2px_8px_rgba(25,49,75,0.018)] pt-[19px] px-0 pb-0">
          <div className="flex justify-between items-start gap-[12px] mb-[14px] px-[19px]">
            <div>
              <h3 className="font-display font-bold text-[14px] text-[#1d3a57] mt-0 mx-0 mb-[5px]">
                Recent shipments
              </h3>
              <p className="text-[14px] text-[#8a97a5] m-0">
                Latest movement across your network
              </p>
            </div>
            <Link
              className="inline-flex items-center gap-[7px] text-[#2778b7] text-[14px] font-bold mt-[8px]"
              to="/app/shipments"
            >
              View all <Icon name="ArrowRight" size={14} />
            </Link>
          </div>
          <div className="overflow-auto w-full">
            <table className="border-collapse w-full min-w-[720px] text-left">
              <thead>
                <tr>
                  <th className="text-[14px] tracking-[0.35px] uppercase text-[#4f575f] bg-[#f8fafb] px-[14px] py-[12px] font-semibold whitespace-nowrap border-y border-[#edf1f4]">
                    Shipment
                  </th>
                  <th className="text-[14px] tracking-[0.35px] uppercase text-[#4f575f] bg-[#f8fafb] px-[14px] py-[12px] font-semibold whitespace-nowrap border-y border-[#edf1f4]">
                    Customer
                  </th>
                  <th className="text-[14px] tracking-[0.35px] uppercase text-[#4f575f] bg-[#f8fafb] px-[14px] py-[12px] font-semibold whitespace-nowrap border-y border-[#edf1f4]">
                    Route
                  </th>
                  <th className="text-[14px] tracking-[0.35px] uppercase text-[#4f575f] bg-[#f8fafb] px-[14px] py-[12px] font-semibold whitespace-nowrap border-y border-[#edf1f4]">
                    ETA
                  </th>
                  <th className="text-[14px] tracking-[0.35px] uppercase text-[#4f575f] bg-[#f8fafb] px-[14px] py-[12px] font-semibold whitespace-nowrap border-y border-[#edf1f4]">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {shipments.slice(0, 4).map((s) => (
                  <tr
                    key={s.id}
                    className="hover:bg-[#fbfcfd] last:[&>td]:border-b-0"
                  >
                    <td className="text-[14px] text-[#607287] px-[14px] py-[13px] border-b border-[#f0f3f6] whitespace-nowrap">
                      <b className="text-[#2d6f9f] font-bold">{s.id}</b>
                    </td>
                    <td className="text-[14px] text-[#607287] px-[14px] py-[13px] border-b border-[#f0f3f6] whitespace-nowrap">
                      {s.customer}
                    </td>
                    <td className="text-[14px] text-[#607287] px-[14px] py-[13px] border-b border-[#f0f3f6] whitespace-nowrap">
                      {s.route}
                    </td>
                    <td className="text-[14px] text-[#607287] px-[14px] py-[13px] border-b border-[#f0f3f6] whitespace-nowrap">
                      {s.eta}
                    </td>
                    <td className="text-[14px] text-[#607287] px-[14px] py-[13px] border-b border-[#f0f3f6] whitespace-nowrap">
                      <StatusBadge status={s.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white border border-[#e8edf1] rounded-[10px] min-w-0 shadow-[0_2px_8px_rgba(25,49,75,0.018)] p-[19px] max-[600px]:p-[15px]">
          <div className="flex justify-between items-start gap-[12px] mb-[14px]">
            <div>
              <h3 className="font-display font-bold text-[14px] text-[#1d3a57] mt-0 mx-0 mb-[5px]">
                Activity stream
              </h3>
              <p className="text-[14px] text-[#8a97a5] m-0">
                Latest operational events
              </p>
            </div>
            <button
              type="button"
              className="w-[36px] h-[36px] border border-transparent bg-transparent text-[#607187] rounded-[8px] inline-grid place-items-center hover:bg-[#f1f5f8] hover:border-[#e5ebf0]"
            >
              <Icon name="MoreHorizontal" />
            </button>
          </div>
          <div className="grid">
            {activity.map((a) => (
              <div
                className="flex gap-[11px] py-[13px] border-b border-[#f0f3f5] last:border-0"
                key={a.title}
              >
                <span
                  className={`w-[8px] h-[8px] rounded-full mt-[4px] shrink-0 ${
                    ACTIVITY_DOT_STYLES[a.type] || ACTIVITY_DOT_STYLES.info
                  }`}
                />
                <div>
                  <b className="block text-[14px] text-[#455b70] leading-[1.5]">
                    {a.title}
                  </b>
                  <small className="block text-[14px] text-[#97a2ad] mt-[4px]">
                    {a.detail}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="flex items-center gap-[8px] text-[#8b98a5] text-[14px] my-[13px]">
        <Icon
          name="Info"
          size={14}
          className="text-[#4f8bb4] shrink-0"
        />{" "}
        Demo workspace data. Connect your APIs to show live operational records.
      </div>
    </div>
  );
}
