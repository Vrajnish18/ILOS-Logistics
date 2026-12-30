import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../../Component/UI/Icons";
import Button, { buttonClasses } from "../../Component/UI/Button";
import { useAuth } from "./AuthContext";

const art =
  "https://routes-control.optiroutes.com/assets/hero-logistics-1-Avjo7hqM.jpg";

const FIELD_LABEL_CLS = "text-[14px] text-black grid gap-[7px]";
const FIELD_INPUT_CLS =
  "w-full border border-[#dfe6ec] rounded-[7px] bg-white px-[13px] py-[12px] text-[14px] text-[#253d55] outline-none transition-all duration-200 focus:border-[#75a9d0] focus:shadow-[0_0_0_3px_rgba(40,119,184,0.09)]";

function AuthFrame({ title, subtitle, children, foot }) {
  return (
    <div className="min-h-screen grid grid-cols-2 bg-white max-[850px]:grid-cols-[0.75fr_1fr] max-[600px]:block">
      <div
        className="min-h-screen bg-cover bg-center relative py-[38px] px-[7%] flex flex-col justify-between text-white max-[850px]:py-[30px] max-[850px]:px-[25px] max-[600px]:min-h-[240px] max-[600px]:py-[22px] max-[600px]:px-[24px]"
        style={{
          backgroundImage: `linear-gradient(180deg,rgba(14,35,60,.18),rgba(14,35,60,.88)),url(${art})`,
        }}
      >
        <Link
          to="/"
          className="font-display inline-flex items-center gap-[10px] font-extrabold text-[19px] tracking-[-0.6px] text-white"
        >
          <span className="w-[36px] h-[36px] rounded-[9px] bg-[var(--navy)] text-white grid place-items-center">
            <Icon name="Boxes" />
          </span>
          <span>
            ILOS
            <small className="block font-sans font-bold text-[14px] tracking-[1.2px] text-[#c1d0de] mt-[1px]">
              INTELLIGENT LOGISTICS
            </small>
          </span>
        </Link>
        <div className="max-w-[500px] mb-[8vh] max-[600px]:mt-[40px] max-[600px]:mb-[15px]">
          <span className="text-[14px] tracking-[1.35px] font-bold text-[#b5cadd]">
            ONE CONNECTED OPERATING SYSTEM
          </span>
          <h2 className="text-[clamp(40px,5vw,65px)] tracking-[-2.8px] leading-[1.06] my-[18px] max-[850px]:text-[42px] max-[600px]:text-[34px] max-[600px]:my-[10px]">
            Bring every
            <br />
            movement into
            <br />
            <em className="not-italic text-[#9ac6e3]">one clear view.</em>
          </h2>
          <p className="text-[14px] text-[#d0dbe5] max-[600px]:hidden">
            From booking to delivery, from fleet to finance.
          </p>
        </div>
        <small className="text-[14px] tracking-[1.3px] text-[#b6c6d5] max-[600px]:hidden">
          ILOS · INTELLIGENT LOGISTICS OPERATING SYSTEM
        </small>
      </div>

      <div className="flex items-center justify-center py-[55px] px-[30px] max-[600px]:py-[38px] max-[600px]:px-[22px]">
        <div className="w-[min(420px,100%)]">
          <Link
            to="/"
            className="inline-flex items-center gap-[8px] text-[#718195] text-[14px] mb-[50px] max-[600px]:mb-[28px]"
          >
            <Icon name="ArrowLeft" size={15} /> Back to website
          </Link>
          <span className="block text-[14px] tracking-[1.35px] font-bold text-[#525f6d]">
            WELCOME TO ILOS
          </span>
          <h1 className="text-[34px] text-[#173553] mt-[12px] mb-[7px] max-[600px]:text-[29px]">
            {title}
          </h1>
          <p className="text-[14px] text-[#7b8998] leading-[1.6] mb-[28px]">
            {subtitle}
          </p>
          {children}
          {foot && <div className="mt-[22px]">{foot}</div>}
        </div>
      </div>
    </div>
  );
}

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@apexlogistics.com");
  const [password, setPassword] = useState("demo1234");
  const [role, setRole] = useState("Operations Manager");
  const [show, setShow] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    login(email, role);
    navigate(role === "Platform Owner" ? "/platform" : "/app");
  };

  return (
    <AuthFrame
      title="Welcome back"
      subtitle="Sign in to your logistics workspace."
    >
      <form className="grid gap-[17px]" onSubmit={submit}>
        <label className={FIELD_LABEL_CLS}>
          Work email
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={FIELD_INPUT_CLS}
          />
        </label>
        <label className={FIELD_LABEL_CLS}>
          Password
          <div className="relative">
            <input
              required
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={FIELD_INPUT_CLS}
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-[8px] top-1/2 -translate-y-1/2 border-0 bg-transparent text-[#7d8b9a]"
            >
              <Icon name={show ? "EyeOff" : "Eye"} size={17} />
            </button>
          </div>
        </label>
        <div className="flex items-center justify-between text-[14px]">
          <label className="flex items-center gap-[6px] text-[#748396]">
            <input type="checkbox" defaultChecked className="w-auto" /> Remember
            me
          </label>
          <a
            href="#forgot"
            onClick={(e) => {
              e.preventDefault();
              alert("Connect this to your forgot-password API.");
            }}
            className="text-primary font-bold"
          >
            Forgot password?
          </a>
        </div>
        <label className={FIELD_LABEL_CLS}>
          Demo role
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className={FIELD_INPUT_CLS}
          >
            <option>Operations Manager</option>
            <option>Business Owner</option>
            <option>Fleet Manager</option>
            <option>Warehouse Manager</option>
            <option>Finance Manager</option>
            <option>Platform Owner</option>
          </select>
        </label>
        <Button type="submit" size="lg" className="w-full mt-[3px]">
          Sign in to workspace <Icon name="ArrowRight" size={17} />
        </Button>
        <p className="flex gap-[7px] items-center text-[#8795a4] text-[14px] m-0">
          <Icon name="Info" size={15} className="text-[#4384b5] shrink-0" />{" "}
          Demo mode: any email and password will sign in.
        </p>
      </form>
      <div className="text-center border-t border-[#edf1f4] mt-[28px] pt-[22px] text-[14px] text-[#788697]">
        New to ILOS?{" "}
        <Link to="/register" className="text-primary font-bold">
          Create an account
        </Link>
      </div>
    </AuthFrame>
  );
}

export function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    industry: "Road Transport",
    password: "",
  });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <AuthFrame
      title="Create your workspace"
      subtitle="Set up your company profile to start exploring ILOS."
    >
      <form
        className="grid gap-[17px]"
        onSubmit={(e) => {
          e.preventDefault();
          localStorage.setItem("ilos-onboarding", JSON.stringify(form));
          navigate("/onboarding");
        }}
      >
        <label className={FIELD_LABEL_CLS}>
          Full name
          <input
            name="name"
            required
            value={form.name}
            onChange={change}
            placeholder="Your full name"
            className={FIELD_INPUT_CLS}
          />
        </label>
        <label className={FIELD_LABEL_CLS}>
          Work email
          <input
            name="email"
            type="email"
            required
            value={form.email}
            onChange={change}
            placeholder="you@company.com"
            className={FIELD_INPUT_CLS}
          />
        </label>
        <label className={FIELD_LABEL_CLS}>
          Company name
          <input
            name="company"
            required
            value={form.company}
            onChange={change}
            placeholder="Company legal name"
            className={FIELD_INPUT_CLS}
          />
        </label>
        <label className={FIELD_LABEL_CLS}>
          Primary industry
          <select
            name="industry"
            value={form.industry}
            onChange={change}
            className={FIELD_INPUT_CLS}
          >
            <option>Road Transport</option>
            <option>Courier & Parcel</option>
            <option>Freight Forwarding</option>
            <option>Warehouse & Distribution</option>
            <option>Cold Chain</option>
            <option>3PL Logistics</option>
            <option>Last-Mile Delivery</option>
          </select>
        </label>
        <label className={FIELD_LABEL_CLS}>
          Create password
          <input
            name="password"
            type="password"
            minLength="8"
            required
            value={form.password}
            onChange={change}
            placeholder="At least 8 characters"
            className={FIELD_INPUT_CLS}
          />
        </label>
        <Button type="submit" size="lg" className="w-full mt-[3px]">
          Continue to setup <Icon name="ArrowRight" size={17} />
        </Button>
        <p className="flex gap-[7px] items-center text-[#8795a4] text-[14px] m-0">
          By continuing, you agree to the workspace setup demonstration.
        </p>
      </form>
      <div className="text-center border-t border-[#edf1f4] mt-[28px] pt-[22px] text-[14px] text-[#788697]">
        Already have an account?{" "}
        <Link to="/login" className="text-primary font-bold">
          Sign in
        </Link>
      </div>
    </AuthFrame>
  );
}

export function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ilos-onboarding")) || {};
    } catch {
      return {};
    }
  });
  const steps = ["Company profile", "Workspace setup", "Invite your team"];
  const update = (e) => setData({ ...data, [e.target.name]: e.target.value });
  const next = () => {
    if (step < 2) setStep(step + 1);
    else {
      localStorage.setItem("ilos-onboarding", JSON.stringify(data));
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f6f8] grid place-items-center p-[30px]">
      <div className="w-[min(620px,100%)] bg-white border border-[#e6ebf0] rounded-[15px] py-[38px] px-[44px] shadow-[var(--shadow)] max-[600px]:py-[27px] max-[600px]:px-[20px]">
        <Link
          to="/"
          className="font-display inline-flex items-center gap-[10px] font-extrabold text-[19px] tracking-[-0.6px] text-[var(--navy)]"
        >
          <span className="w-[36px] h-[36px] rounded-[9px] bg-[var(--navy)] text-white grid place-items-center">
            <Icon name="Boxes" />
          </span>
          <span>
            ILOS
            <small className="block font-sans font-bold text-[14px] tracking-[1.2px] text-[#8795a5] mt-[1px]">
              WORKSPACE SETUP
            </small>
          </span>
        </Link>

        <div className="grid grid-cols-3 my-[34px] mb-[38px] relative">
          <div className="absolute top-[14px] left-[10%] right-[10%] h-px bg-[#e4eaf0]" />
          {steps.map((s, i) => {
            const active = i <= step;
            return (
              <div
                key={s}
                className={`relative flex items-center flex-col gap-[8px] ${
                  active ? "text-primary" : "text-[#9aa6b3]"
                }`}
              >
                <span
                  className={`w-[29px] h-[29px] rounded-full border grid place-items-center text-[14px] font-bold z-[1] ${
                    active
                      ? "bg-primary border-primary text-white"
                      : "border-[#dce4eb] bg-white"
                  }`}
                >
                  {i + 1}
                </span>
                <small className="text-[14px] max-[600px]:text-[14px]">
                  {s}
                </small>
              </div>
            );
          })}
        </div>

        <span className="text-[14px] tracking-[1.35px] font-bold text-[#525f6d]">
          STEP 0{step + 1} / 03
        </span>
        <h1 className="text-[29px] text-[#173553] my-[10px]">{steps[step]}</h1>
        <p className="text-[14px] text-[#7b8998] leading-[1.6] mb-[28px]">
          Configure the essentials. You can refine these settings later.
        </p>

        {step === 0 ? (
          <div className="grid gap-[17px] mt-[25px]">
            <label className={FIELD_LABEL_CLS}>
              Company legal name
              <input
                name="company"
                value={data.company || ""}
                onChange={update}
                className={FIELD_INPUT_CLS}
              />
            </label>
            <label className={FIELD_LABEL_CLS}>
              Primary industry
              <select
                name="industry"
                value={data.industry || "Road Transport"}
                onChange={update}
                className={FIELD_INPUT_CLS}
              >
                <option>Road Transport</option>
                <option>Courier & Parcel</option>
                <option>Freight Forwarding</option>
                <option>Warehouse & Distribution</option>
                <option>Cold Chain</option>
                <option>3PL Logistics</option>
              </select>
            </label>
            <label className={FIELD_LABEL_CLS}>
              Registered city
              <input
                name="city"
                value={data.city || ""}
                onChange={update}
                placeholder="Ahmedabad"
                className={FIELD_INPUT_CLS}
              />
            </label>
            <label className={FIELD_LABEL_CLS}>
              GSTIN (optional)
              <input
                name="gstin"
                value={data.gstin || ""}
                onChange={update}
                placeholder="Enter GSTIN"
                className={FIELD_INPUT_CLS}
              />
            </label>
          </div>
        ) : step === 1 ? (
          <div className="grid gap-[17px] mt-[25px]">
            <label className={FIELD_LABEL_CLS}>
              Workspace URL
              <input
                name="workspace"
                value={data.workspace || ""}
                onChange={update}
                placeholder="your-company.ilos.app"
                className={FIELD_INPUT_CLS}
              />
            </label>
            <label className={FIELD_LABEL_CLS}>
              Number of branches
              <select
                name="branches"
                value={data.branches || "1"}
                onChange={update}
                className={FIELD_INPUT_CLS}
              >
                <option>1</option>
                <option>2–5</option>
                <option>6–20</option>
                <option>20+</option>
              </select>
            </label>
            <label className={FIELD_LABEL_CLS}>
              Preferred theme
              <select
                name="theme"
                value={data.theme || "Light"}
                onChange={update}
                className={FIELD_INPUT_CLS}
              >
                <option>Light</option>
                <option>Dark</option>
              </select>
            </label>
          </div>
        ) : (
          <div className="grid gap-[17px] mt-[25px]">
            <label className={FIELD_LABEL_CLS}>
              Invite team emails
              <input
                name="invite"
                value={data.invite || ""}
                onChange={update}
                placeholder="ops@company.com, finance@company.com"
                className={FIELD_INPUT_CLS}
              />
            </label>
            <div className="flex gap-[12px] bg-[#f2f7fa] p-[15px] rounded-[8px] text-[#39749e]">
              <Icon name="Users" size={20} />
              <div>
                <b className="text-[14px]">Start with your core operators</b>
                <p className="text-[14px] leading-[1.6] text-[#718397] mt-[5px] mb-0">
                  Invite operations, fleet and finance colleagues. You can
                  assign detailed permissions after setup.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between mt-[30px]">
          <button
            type="button"
            className={buttonClasses({ variant: "ghost" })}
            onClick={() => (step ? setStep(step - 1) : navigate("/register"))}
          >
            Back
          </button>
          <Button onClick={next}>
            {step === 2 ? "Finish setup" : "Continue"}{" "}
            <Icon name="ArrowRight" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
