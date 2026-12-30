import { Link, useParams } from "react-router-dom";
import StatCard from "../../Component/UI/StatCard";
import StatusBadge from "../../Component/UI/StatusBadge";
import Button from "../../Component/UI/Button";
import Icon from "../../Component/UI/Icons";

const tenants = [
  ["Apex Logistics Pvt. Ltd.", "Professional", "84", "Active"],
  ["Northstar Express", "Business", "42", "Active"],
  ["Meridian 3PL", "Enterprise", "216", "Active"],
  ["BluePeak Transport", "Essential", "12", "Trial"],
  ["Westline Freight", "Business", "56", "Suspended"],
];

export default function PlatformAdmin() {
  const { section } = useParams();
  const labels = {
    tenants: "Tenant management",
    partners: "Partner management",
    plans: "Plans & subscriptions",
    usage: "Usage & metering",
    system: "System health",
  };
  const title = labels[section] || "Platform overview";

  return (
    <div>
      <div className="flex justify-between items-end gap-[20px] mb-[25px] max-[600px]:block">
        <div>
          <span className="text-[14px] tracking-[1.35px] font-bold text-[#525f6d]">
            TIER 0 · GLOBAL PLATFORM CONTROL
          </span>
          <h1 className="text-[27px] text-[#183653] my-[7px] max-[600px]:text-[24px]">
            {title}
          </h1>
          <p className="text-[14px] text-[#8190a0] m-0 leading-[1.6]">
            Manage the ILOS SaaS ecosystem, partner network and service health.
          </p>
        </div>
        <Button icon="Plus" className="max-[600px]:mt-[16px]">
          {section === "tenants" ? "Provision tenant" : "Create new"}
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-[14px] mb-[18px] max-[600px]:grid-cols-2 max-[600px]:gap-[9px]">
        <StatCard
          label="Total tenants"
          value="248"
          change="+18 this month"
          icon="Building2"
        />
        <StatCard
          label="Active subscriptions"
          value="216"
          change="87.1% active"
          icon="CreditCard"
        />
        <StatCard
          label="Monthly recurring revenue"
          value="₹28.4L"
          change="+9.4% month-on-month"
          icon="IndianRupee"
        />
        <StatCard
          label="Platform health"
          value="99.96%"
          change="All core services operational"
          icon="Activity"
        />
      </div>

      <div className="grid gap-[16px] mb-[16px] grid-cols-[1.35fr_0.9fr] max-[1100px]:grid-cols-2 max-[850px]:grid-cols-1">
        <section className="bg-white border border-[#e8edf1] rounded-[10px] min-w-0 shadow-[0_2px_8px_rgba(25,49,75,0.018)] pt-[19px] px-0 pb-0">
          <div className="flex justify-between items-start gap-[12px] mb-[14px] px-[19px]">
            <div>
              <h3 className="font-display font-bold text-[14px] text-[#1d3a57] mt-0 mx-0 mb-[5px]">
                {section === "tenants"
                  ? "Tenant directory"
                  : "Recently active tenants"}
              </h3>
              <p className="text-[14px] text-[#8a97a5] m-0">
                Workspace provisioning and subscription status
              </p>
            </div>
            <Link
              className="inline-flex items-center gap-[7px] text-[#2778b7] text-[14px] font-bold mt-[8px]"
              to="/platform/tenants"
            >
              Manage tenants <Icon name="ArrowRight" size={14} />
            </Link>
          </div>
          <div className="overflow-auto w-full">
            <table className="border-collapse w-full min-w-[720px] text-left">
              <thead>
                <tr>
                  <th className="text-[14px] tracking-[0.35px] uppercase text-[#4f575f] bg-[#f8fafb] px-[14px] py-[12px] font-semibold whitespace-nowrap border-y border-[#edf1f4]">
                    Tenant
                  </th>
                  <th className="text-[14px] tracking-[0.35px] uppercase text-[#4f575f] bg-[#f8fafb] px-[14px] py-[12px] font-semibold whitespace-nowrap border-y border-[#edf1f4]">
                    Plan
                  </th>
                  <th className="text-[14px] tracking-[0.35px] uppercase text-[#4f575f] bg-[#f8fafb] px-[14px] py-[12px] font-semibold whitespace-nowrap border-y border-[#edf1f4]">
                    Users
                  </th>
                  <th className="text-[14px] tracking-[0.35px] uppercase text-[#4f575f] bg-[#f8fafb] px-[14px] py-[12px] font-semibold whitespace-nowrap border-y border-[#edf1f4]">
                    Status
                  </th>
                  <th className="text-[14px] tracking-[0.35px] uppercase text-[#4f575f] bg-[#f8fafb] px-[14px] py-[12px] font-semibold whitespace-nowrap border-y border-[#edf1f4]">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {tenants.map((t) => (
                  <tr
                    key={t[0]}
                    className="hover:bg-[#fbfcfd] last:[&>td]:border-b-0"
                  >
                    <td className="text-[14px] text-[#607287] px-[14px] py-[13px] border-b border-[#f0f3f6] whitespace-nowrap">
                      <b>{t[0]}</b>
                    </td>
                    <td className="text-[14px] text-[#607287] px-[14px] py-[13px] border-b border-[#f0f3f6] whitespace-nowrap">
                      {t[1]}
                    </td>
                    <td className="text-[14px] text-[#607287] px-[14px] py-[13px] border-b border-[#f0f3f6] whitespace-nowrap">
                      {t[2]}
                    </td>
                    <td className="text-[14px] text-[#607287] px-[14px] py-[13px] border-b border-[#f0f3f6] whitespace-nowrap">
                      <StatusBadge status={t[3]} />
                    </td>
                    <td className="text-[14px] text-[#607287] px-[14px] py-[13px] border-b border-[#f0f3f6] whitespace-nowrap">
                      <button
                        type="button"
                        className="border-0 bg-transparent text-primary text-[14px] font-bold"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white border border-[#e8edf1] rounded-[10px] min-w-0 shadow-[0_2px_8px_rgba(25,49,75,0.018)]">
          <div className="flex justify-between items-start gap-[12px] mb-[14px]">
            <div>
              <h3 className="font-display font-bold text-[14px] text-[#1d3a57] mt-0 mx-0 mb-[5px]">
                Service health
              </h3>
              <p className="text-[14px] text-[#8a97a5] m-0">
                Core platform services
              </p>
            </div>
            <StatusBadge status="Operational" />
          </div>
          <div className="grid gap-0">
            {[
              "Authentication & identity",
              "Tenant provisioning",
              "Shipment event service",
              "Billing & metering",
              "Notification gateway",
            ].map((x) => (
              <div
                key={x}
                className="flex items-center justify-between py-[14px] border-b border-[#eff2f5] last:border-0 text-[14px] text-[#66798c]"
              >
                <span className="flex items-center gap-[8px]">
                  <i className="w-[7px] h-[7px] rounded-full bg-[#20a58b]" />
                  {x}
                </span>
                <b className="text-[#169b86] text-[14px]">Healthy</b>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="bg-white border border-[#e8edf1] rounded-[10px] min-w-0 shadow-[0_2px_8px_rgba(25,49,75,0.018)] p-[22px] mt-[16px]">
        <div>
          <h3 className="font-display font-bold text-[14px] text-[#1d3a57] mt-0 mx-0 mb-[5px]">
            Platform administration
          </h3>
          <p className="text-[14px] text-[#8a97a5] m-0">
            Use the dedicated areas to manage tenant lifecycle, commercial
            plans, partner access and platform governance.
          </p>
        </div>
        <div className="grid grid-cols-5 gap-[8px] mt-[20px] max-[850px]:grid-cols-3 max-[600px]:grid-cols-2">
          {[
            ["tenants", "Building2", "Tenants"],
            ["partners", "Handshake", "Partners"],
            ["plans", "CreditCard", "Plans"],
            ["usage", "Gauge", "Usage"],
            ["system", "ShieldCheck", "System health"],
          ].map(([path, icon, name]) => (
            <Link
              to={`/platform/${path}`}
              key={path}
              className="border border-[#e8edf1] rounded-[7px] p-[12px] flex items-center gap-[8px] text-[#527087] text-[14px] hover:border-[#b9d2e4] hover:bg-[#f8fbfd]"
            >
              <Icon name={icon} className="text-primary" />
              <span className="flex-1">{name}</span>
              <Icon name="ArrowUpRight" size={14} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
