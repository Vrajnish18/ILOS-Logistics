import { Link } from "react-router-dom";
import Icon from "../../Component/UI/Icons";
import ScrollReveal from "../../Component/UI/ScrollReveal";
import { buttonClasses } from "../../Component/UI/Button";
import heroImg3 from "../../assets/hero-cargo-ship.jpg"
import heroImg from "../../../public/Images/hero-ilos-theme.jpg";
import Container from "./component/Container";

const warehouseImg =
  "https://ifa-forwarding.net/blog/wp-content/uploads/2025/11/warehouse-interior-with-forklifts-shelving.jpg";
const portImg =
  "https://gestion.pe/resizer/v2/BTM7H7O5X5AARGBHRZUK74Y7PI.jpg?auth=be4b8aeaf9bf83ea9b9035328536bcc2bb261e5562e82f71b0e0e8655536e527&height=1199&quality=75&smart=true&width=1800";
const heroImg2 = "https://www.msg.group/.imaging/focalpoint/hero/1920x/dam/jcr:d1c9a483-8566-4908-b15f-fc997b8a0c11/travel_logistics.jpg"

const industries = [
  ["Road transport", "Truck"],
  ["Courier & parcel", "Package"],
  ["Freight forwarding", "Ship"],
  ["Warehouse & distribution", "Warehouse"],
  ["Maritime & container", "Anchor"],
  ["Air cargo", "Plane"],
  ["Cold chain & pharma", "Thermometer"],
  ["3PL logistics", "Boxes"],
  ["Intermodal", "TrainFront"],
  ["Last-mile delivery", "Bike"],
  ["Manufacturing supply chain", "Factory"],
];

const capabilities = [
  [
    "Unified operations",
    "Connect orders, shipments, fleet, warehouse and finance in one operating workspace.",
    "Workflow",
  ],
  [
    "Live physical visibility",
    "Bring GPS, scanners, RFID and cold-chain telemetry into one control tower.",
    "Radar",
  ],
  [
    "AI-assisted decisions",
    "Predict delays, surface exceptions and recommend actions under company policy.",
    "Sparkles",
  ],
  [
    "Branded customer experience",
    "Deliver shipper, vendor and driver experiences under your own brand.",
    "PanelsTopLeft",
  ],
];

const SIGNAL_LINE_HEIGHTS = ["30%", "55%", "80%", "100%"];
const INSIGHT_BAR_HEIGHTS = [
  "30%",
  "42%",
  "37%",
  "55%",
  "48%",
  "68%",
  "62%",
  "76%",
  "69%",
  "83%",
  "75%",
  "96%",
];

function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div className="max-w-[640px] mx-auto mb-[52px] text-center max-[600px]:mb-[35px]">
      <span className="text-[14px] tracking-[1.35px] font-bold text-[#525f6d]">
        {eyebrow}
      </span>
      <h2 className="text-[clamp(32px,4vw,46px)] tracking-[-1.8px] leading-[1.15] text-[#142d4e] my-[14px] max-[600px]:text-[32px]">
        {title}
      </h2>
      <p className="text-[#738296] text-[14px] leading-[1.8] m-0">{desc}</p>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      <section className="relative w-full min-h-[100svh] max-[600px]:min-h-[680px] flex flex-col overflow-hidden bg-[#061322]">
        <img
          src={heroImg}
          alt="Global maritime freight and logistics operations"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,18,34,0.58)_0%,rgba(6,18,34,0.16)_38%,rgba(6,18,34,0.64)_72%,rgba(6,18,34,0.95)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,18,34,0.72)_0%,rgba(6,18,34,0.36)_46%,transparent_100%)]" />

        <Container className="h-[100vh]">
          <div className="relative z-[1] h-full flex-1 flex flex-col justify-between w-full pt-[78px] pb-0 max-[600px]:pt-[65px]">
            <div className="flex-1 flex items-center py-[32px]">
              <div className="max-w-[560px]">
                <div className="flex items-center gap-[12px] mb-[18px]">
                  <span className="w-[26px] h-[1.5px] bg-[#c8a055] shrink-0" />
                  <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#c8b89a]">
                    THE INTELLIGENT LOGISTICS OPERATING SYSTEM
                  </span>
                </div>

                <h1 className="text-[clamp(42px,5vw,66px)] leading-[1.08] tracking-[-1.6px] text-white font-normal mt-0 mb-[20px] max-[600px]:text-[36px]">
                  Move goods. Move
                  <br />
                  <em className="font-['Georgia',serif] italic font-normal text-white/95">
                    business forward.
                  </em>
                </h1>

                <p className="text-[15px] leading-[1.7] text-slate-300/90 max-w-[460px] mt-0 mb-[30px]">
                  One connected platform to orchestrate every shipment, fleet,
                  warehouse and financial workflow — integrating operations and
                  intelligence into a single, dependable execution.
                </p>

                <div className="flex items-center gap-[10px] flex-wrap">
                  <Link
                    to="/register"
                    className="group inline-flex items-center gap-[4px] transition-transform duration-200 hover:-translate-y-px"
                  >
                    <span className="h-[44px] px-[22px] rounded-full bg-white text-[#142d4e] text-[14px] font-semibold inline-flex items-center justify-center shadow-sm group-hover:bg-slate-50 transition-colors">
                      Explore ILOS
                    </span>
                    <span className="w-[44px] h-[44px] rounded-full bg-white text-[#142d4e] grid place-items-center shadow-sm group-hover:bg-slate-50 transition-colors">
                      <Icon
                        name="ArrowUpRight"
                        size={17}
                        className="transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
                      />
                    </span>
                  </Link>
                  <a
                    href="#platform"
                    className="inline-flex items-center gap-[9px] h-[44px] px-[22px] rounded-full border border-white/25 bg-white/10 backdrop-blur-md text-white text-[14px] font-semibold hover:bg-white/20 hover:border-white/40 transition-all duration-200 hover:-translate-y-px"
                  >
                    <Icon name="PlayCircle" size={17} /> Discover platform
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-white/15 py-[20px] flex items-center justify-between gap-[16px] flex-wrap">
              <div className="flex items-center gap-[12px]">
                <div className="flex items-center">
                  <span className="w-[29px] h-[29px] rounded-full border-2 border-white bg-[#dce7ef] text-[#284766] text-[13px] font-extrabold grid place-items-center">
                    O
                  </span>
                  <span className="w-[29px] h-[29px] rounded-full border-2 border-white bg-[#d7e9e6] text-[#284766] text-[13px] font-extrabold grid place-items-center -ml-[5px]">
                    F
                  </span>
                  <span className="w-[29px] h-[29px] rounded-full border-2 border-white bg-[#eee4d8] text-[#284766] text-[13px] font-extrabold grid place-items-center -ml-[5px]">
                    W
                  </span>
                </div>
                <p className="m-0 text-[13.5px] text-slate-300/85">
                  <strong className="font-semibold text-white">
                    One operating picture
                  </strong>{" "}
                  <span className="text-white/50">·</span> From first booking to
                  final settlement
                </p>
              </div>

              <a
                href="#platform"
                className="inline-flex items-center gap-[6px] text-[13px] font-medium text-white/75 hover:text-white transition-colors"
              >
                Scroll Down <Icon name="ArrowDown" size={14} />
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <section className="pt-[26px] pb-[34px] border-t border-[#edf1f4] flex items-center justify-between gap-[30px] max-[850px]:p-[24px] max-[600px]:block max-[600px]:py-[22px] max-[600px]:px-[20px]">
          <span className="text-[14px] tracking-[1.4px] text-[#9aa5b0] font-bold">
            BUILT FOR THE COMPLEXITY OF
          </span>
          <div className="flex gap-[clamp(20px,4vw,58px)] flex-wrap max-[850px]:gap-[20px] max-[600px]:mt-[15px] max-[600px]:gap-[14px]">
            <b className="font-display font-extrabold text-[14px] tracking-[1px] text-[#8190a0]">
              TRANSPORT
            </b>
            <b className="font-display font-extrabold text-[14px] tracking-[1px] text-[#8190a0]">
              WAREHOUSING
            </b>
            <b className="font-display font-extrabold text-[14px] tracking-[1px] text-[#8190a0]">
              FREIGHT
            </b>
            <b className="font-display font-extrabold text-[14px] tracking-[1px] text-[#8190a0]">
              COURIER
            </b>
            <b className="font-display font-extrabold text-[14px] tracking-[1px] text-[#8190a0]">
              3PL
            </b>
          </div>
        </section>
      </Container>

      <section
        id="platform"
        className="py-[105px] bg-[#f6f8fa] max-[850px]:py-[75px] max-[600px]:py-[65px]"
      >
        <Container>
          <ScrollReveal>
            <SectionTitle
              eyebrow="THE PLATFORM"
              title="One system. Every moving part."
              desc="Replace fragmented tools and disconnected updates with one operational source of truth across your logistics business."
            />
          </ScrollReveal>
          <div className="grid grid-cols-[1.35fr_0.8fr] gap-[18px] max-[850px]:grid-cols-1">
            <ScrollReveal className="border border-[#e8edf1] bg-white rounded-[13px] overflow-hidden relative grid grid-cols-[0.92fr_1.08fr] min-h-[330px] max-[850px]:min-h-[290px] max-[600px]:grid-cols-1">
              <div className="py-[35px] px-[28px]">
                <span className="text-[14px] tracking-[1.35px] font-bold text-[#525f6d]">
                  01 / OPERATE
                </span>
                <h3 className="text-[22px] leading-[1.3] tracking-[-0.7px] text-[#173553] mt-[15px] mb-[12px]">
                  See the whole operation, not just the next task.
                </h3>
                <p className="text-[14px] text-[#748296] leading-[1.8]">
                  Coordinate orders, dispatch, vehicles, hubs and deliveries from
                  a shared workspace built around the real movement of goods.
                </p>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-[7px] text-[#2778b7] text-[14px] font-bold mt-[8px]"
                >
                  Explore workspace <Icon name="ArrowUpRight" size={16} />
                </Link>
              </div>
              <img
                src={warehouseImg}
                alt="Warehouse logistics operation"
                className="h-full w-full object-cover max-[600px]:h-[190px]"
              />
            </ScrollReveal>

            <ScrollReveal className="border rounded-[13px] overflow-hidden min-h-[280px] relative bg-[#142d4e] text-white py-[30px] px-[28px] border-[#142d4e]">
              <span className="text-[14px] tracking-[1.35px] font-bold text-[#9db6ce]">
                02 / CONNECT
              </span>
              <Icon name="RadioTower" size={28} />
              <h3 className="text-[22px] leading-[1.3] tracking-[-0.7px] text-white max-w-[260px] mt-[15px] mb-[12px]">
                From physical signals to actionable visibility.
              </h3>
              <p className="text-[14px] text-[#bdcad7] leading-[1.8]">
                Bring GPS, barcode, RFID and sensor events into a consistent
                shipment timeline.
              </p>
              <div className="flex gap-[6px] items-end h-[48px] mt-[25px]">
                {SIGNAL_LINE_HEIGHTS.map((height, idx) => (
                  <i
                    key={idx}
                    style={{ height }}
                    className="block w-[16px] rounded-t-[4px] bg-[#4c95c7] opacity-80"
                  />
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal className="border border-[#e8edf1] bg-white rounded-[13px] overflow-hidden relative col-span-full flex items-center justify-between py-[32px] px-[38px] min-h-[230px] max-[850px]:col-auto max-[600px]:block max-[600px]:p-[25px]">
              <div className="max-w-[400px]">
                <span className="text-[14px] tracking-[1.35px] font-bold text-[#525f6d]">
                  03 / INTELLIGENCE
                </span>
                <h3 className="text-[25px] leading-[1.3] tracking-[-0.7px] text-[#173553] mt-[15px] mb-[12px]">
                  Make the next decision with context.
                </h3>
                <p className="text-[14px] text-[#748296] leading-[1.8]">
                  Operational analytics and policy-governed AI help teams identify
                  risk, understand margins and act earlier.
                </p>
              </div>
              <div className="w-[43%] py-[17px] px-[19px] border border-[#e8edf1] rounded-[9px] bg-[#fbfcfd] max-[600px]:w-full max-[600px]:mt-[20px]">
                <div className="flex justify-between text-[14px] text-[#8090a0] tracking-[0.7px]">
                  <span>NETWORK PERFORMANCE</span>
                  <b className="text-[#159b87]">+18.6%</b>
                </div>
                <div className="h-[75px] flex items-end gap-[8px] mt-[12px] border-b border-[#e8edf1]">
                  {INSIGHT_BAR_HEIGHTS.map((height, idx) => (
                    <i
                      key={idx}
                      style={{ height }}
                      className="flex-1 bg-[#8ab8d9] rounded-t-[3px]"
                    />
                  ))}
                </div>
                <small className="text-[14px] text-[#9aa5b0] block mt-[8px]">
                  Illustrative performance trend
                </small>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <Container>
        <section
          id="capabilities"
          className="py-[105px] bg-white max-[850px]:py-[75px] max-[600px]:py-[65px]"
        >
          <ScrollReveal>
            <SectionTitle
              eyebrow="CONNECTED CAPABILITIES"
              title="Designed around how logistics actually works."
              desc="A shared operational core with configurable workflows for the way each business moves."
            />
          </ScrollReveal>
          <div className="grid grid-cols-4 gap-[15px] max-[1100px]:grid-cols-2 max-[600px]:grid-cols-2 max-[600px]:gap-[9px]">
            {capabilities.map(([title, desc, icon], i) => (
              <ScrollReveal key={title}>
                <article className="border border-[#e8edf1] rounded-[11px] py-[24px] px-[21px] min-h-[260px] relative transition-all duration-200 hover:-translate-y-[4px] hover:shadow-[var(--shadow)] hover:border-[#d7e3ed] max-[600px]:py-[17px] max-[600px]:px-[14px] max-[600px]:min-h-[250px]">
                  <span className="font-display font-bold text-[14px] text-[#9ca9b6] tracking-[1px]">
                    0{i + 1}
                  </span>
                  <div className="w-[42px] h-[42px] rounded-[9px] bg-[#edf4f9] text-primary grid place-items-center mt-[25px] mb-[18px]">
                    <Icon name={icon} size={21} />
                  </div>
                  <h3 className="text-[16px] tracking-[-0.3px] text-[#193753] mb-[10px] max-[600px]:text-[14px]">
                    {title}
                  </h3>
                  <p className="text-[14px] leading-[1.8] text-[#7b8998] max-[600px]:text-[14px]">
                    {desc}
                  </p>
                  <Icon
                    name="ArrowUpRight"
                    className="absolute right-[20px] bottom-[22px] text-[#8ea0b1]"
                    size={18}
                  />
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </Container>

      <section
        id="industries"
        className="py-[105px] bg-[#f6f8fa] max-[850px]:py-[75px] max-[600px]:py-[65px]"
      >
        <Container>
          <ScrollReveal>
            <SectionTitle
              eyebrow="INDUSTRY CONFIGURABLE"
              title="One foundation. Eleven ways to operate."
              desc="Activate the workflows, terminology and capabilities your business needs — without splitting the product into separate systems."
            />
          </ScrollReveal>
          <div className="grid grid-cols-[0.92fr_1.08fr] gap-[35px] items-stretch max-[850px]:grid-cols-1">
            <div className="min-h-[500px] relative rounded-[12px] overflow-hidden max-[850px]:min-h-[300px] max-[600px]:min-h-[250px]">
              <img
                src={portImg}
                alt="Aerial view of international shipping container port"
                className="h-full w-full object-cover absolute inset-0"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgba(15,40,66,0.84))]" />
              <div className="absolute z-[1] bottom-[35px] left-[34px] text-white">
                <span className="text-[14px] tracking-[1.5px] text-[#b6cee1] font-bold">
                  SHARED CORE
                </span>
                <b className="block font-display font-extrabold text-[31px] leading-[1.2] mt-[12px]">
                  Industry-ready
                  <br />
                  by design.
                </b>
              </div>
            </div>
            <div className="grid grid-cols-2 content-center gap-x-[22px] gap-y-0 max-[600px]:grid-cols-1">
              {industries.map(([name, icon], i) => (
                <div
                  className="flex items-center gap-[10px] border-b border-[#e1e8ee] py-[16px] text-[#496075]"
                  key={name}
                >
                  <span className="text-[14px] text-[#9caab7] w-[18px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Icon name={icon} size={18} className="text-[#3a7eaf]" />
                  <b className="text-[14px] font-semibold flex-1">{name}</b>
                  <Icon
                    name="ArrowUpRight"
                    size={16}
                    className="text-[#aab5c0]"
                  />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <section
          id="pricing"
          className="py-[105px] bg-white max-[850px]:py-[75px] max-[600px]:py-[65px]"
        >
          <ScrollReveal>
            <SectionTitle
              eyebrow="FLEXIBLE DELIVERY"
              title="Built to scale with your operating model."
              desc="A configurable platform for direct SaaS customers, white-label partners and dedicated enterprise deployments."
            />
          </ScrollReveal>
          <div className="max-w-[1050px] mx-auto grid grid-cols-3 gap-[16px] max-[850px]:grid-cols-1">
            {[
              [
                "Public SaaS",
                "Start with a shared cloud workspace.",
                "Self-serve onboarding",
                "Usage-based entitlements",
                "Standard support",
              ],
              [
                "White-label partner",
                "Bring your own brand and customer network.",
                "Partner tenant hierarchy",
                "Branded portals & domains",
                "Partner-level billing",
              ],
              [
                "Enterprise deployment",
                "Dedicated control for complex operations.",
                "Private cloud or on-premise",
                "Advanced governance",
                "Enterprise integrations",
              ],
            ].map((p, i) => (
              <ScrollReveal key={p[0]}>
                <article
                  className={`py-[30px] px-[26px] border rounded-[12px] ${i === 1
                    ? "border-[#2d78b6] shadow-[0_10px_30px_rgba(40,119,184,0.1)] relative"
                    : "border-[#e5ebf0]"
                    }`}
                >
                  {i === 1 && (
                    <span className="absolute right-[18px] -top-[10px] bg-primary text-white py-[5px] px-[9px] rounded-[4px] text-[14px] tracking-[0.8px] font-bold">
                      FLEXIBLE PARTNER MODEL
                    </span>
                  )}
                  <span className="text-[14px] tracking-[1.35px] font-bold text-[#525f6d]">
                    0{i + 1} / DELIVERY MODEL
                  </span>
                  <h3 className="text-[21px] text-[#173553] mt-[17px] mb-[8px]">
                    {p[0]}
                  </h3>
                  <p className="text-[14px] leading-[1.7] text-[#7b8998] min-h-[42px] max-[850px]:min-h-0">
                    {p[1]}
                  </p>
                  <ul className="list-none p-0 mt-[23px] mb-[26px] grid gap-[13px]">
                    {p.slice(2).map((x) => (
                      <li
                        key={x}
                        className="flex gap-[9px] items-center text-[#596d80] text-[14px]"
                      >
                        <Icon
                          name="Check"
                          size={15}
                          className="text-[#169b86]"
                        />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <Link
                    className={buttonClasses({
                      variant: i === 1 ? "primary" : "outline",
                      className: "w-full",
                    })}
                    to="/register"
                  >
                    Get started <Icon name="ArrowUpRight" size={15} />
                  </Link>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </Container>

      <section className="bg-[#142d4e] text-white py-[75px]">
        <Container>
          <div className="flex items-center justify-between overflow-hidden min-h-[380px] max-[850px]:py-[60px] max-[600px]:block max-[600px]:py-[55px]">
            <div>
              <span className="text-[14px] tracking-[1.35px] font-bold text-[#a9c2d8]">
                YOUR OPERATIONS, CONNECTED
              </span>
              <h2 className="text-[44px] leading-[1.1] tracking-[-1.8px] my-[15px] max-[600px]:text-[38px]">
                Make every movement
                <br />
                count.
              </h2>
              <p className="text-[#c2d0dd] text-[14px] mb-[24px]">
                Bring your logistics operation into one clear, connected system.
              </p>
              <Link
                className={buttonClasses({ variant: "light", size: "lg" })}
                to="/register"
              >
                Start with ILOS <Icon name="ArrowUpRight" size={17} />
              </Link>
            </div>

            <div className="w-[340px] h-[280px] relative mr-[60px] max-[850px]:mr-0 max-[850px]:scale-[0.8] max-[600px]:mt-[25px] max-[600px]:mx-auto max-[600px]:mb-0 max-[600px]:scale-[0.72] max-[600px]:origin-top max-[600px]:h-[205px]">
              <div className="absolute border border-[rgba(174,207,230,0.23)] rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[210px] h-[210px]" />
              <div className="absolute border border-[rgba(174,207,230,0.23)] rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[25deg] w-[310px] h-[270px]" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[75px] h-[75px] bg-primary rounded-[20px] grid place-items-center shadow-[0_0_50px_rgba(49,133,190,0.4)]">
                <Icon name="Boxes" size={34} />
              </div>
              <span className="absolute bg-[#1c4167] border border-[rgba(188,215,236,0.2)] py-[7px] px-[10px] rounded-[5px] text-[14px] tracking-[1px] text-[#dce9f4] top-0 left-[45%]">
                ORDERS
              </span>
              <span className="absolute bg-[#1c4167] border border-[rgba(188,215,236,0.2)] py-[7px] px-[10px] rounded-[5px] text-[14px] tracking-[1px] text-[#dce9f4] -right-[10px] top-[46%]">
                FLEET
              </span>
              <span className="absolute bg-[#1c4167] border border-[rgba(188,215,236,0.2)] py-[7px] px-[10px] rounded-[5px] text-[14px] tracking-[1px] text-[#dce9f4] bottom-[10px] left-[39%]">
                FINANCE
              </span>
              <span className="absolute bg-[#1c4167] border border-[rgba(188,215,236,0.2)] py-[7px] px-[10px] rounded-[5px] text-[14px] tracking-[1px] text-[#dce9f4] -left-[10px] top-[46%]">
                VISIBILITY
              </span>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
