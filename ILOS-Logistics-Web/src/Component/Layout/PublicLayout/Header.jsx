import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "../../UI/Icons";
import { buttonClasses } from "../../UI/Button";
import Container from "../../../Features/Landing/component/Container";

const Header = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = isHome && !scrolled;

  return (
    <div
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${isTransparent
          ? "bg-transparent border-b border-transparent"
          : "bg-white/95 backdrop-blur-md border-b border-[#eff2f5] shadow-[0_4px_20px_rgba(20,45,78,0.06)]"
        }`}
    >
      <Container>
        <header className="h-[78px] flex items-center justify-between relative z-[5] max-[600px]:h-[65px]">
          <Link
            to="/"
            className={`font-display inline-flex items-center gap-[10px] font-extrabold text-[19px] tracking-[-0.6px] transition-colors duration-300 ${isTransparent ? "text-white" : "text-navy"
              }`}
          >
            <span
              className={`w-[36px] h-[36px] rounded-[9px] grid place-items-center transition-colors duration-300 ${isTransparent
                  ? "bg-white/15 border border-white/25 text-white"
                  : "bg-navy border border-transparent text-white"
                }`}
            >
              <Icon name="Boxes" size={21} />
            </span>
            <span>
              ILOS
              <small
                className={`block font-sans font-bold text-[14px] tracking-[1.2px] mt-[1px] transition-colors duration-300 ${isTransparent ? "text-white/70" : "text-[#8795a5]"
                  }`}
              >
                INTELLIGENT LOGISTICS
              </small>
            </span>
          </Link>

          <nav
            className={`flex gap-[34px] text-[14px] font-semibold max-[850px]:hidden transition-colors duration-300 ${isTransparent ? "text-white/80" : "text-[#5e6e80]"
              }`}
          >
            <a
              href="/#platform"
              className={
                isTransparent ? "hover:text-white" : "hover:text-primary"
              }
            >
              Platform
            </a>
            <a
              href="/#industries"
              className={
                isTransparent ? "hover:text-white" : "hover:text-primary"
              }
            >
              Industries
            </a>
            <a
              href="/#capabilities"
              className={
                isTransparent ? "hover:text-white" : "hover:text-primary"
              }
            >
              Capabilities
            </a>
            <a
              href="/#pricing"
              className={
                isTransparent ? "hover:text-white" : "hover:text-primary"
              }
            >
              Pricing
            </a>
          </nav>

          <div className="flex gap-[9px] items-center max-[850px]:ml-auto max-[850px]:mr-[12px]">
            <Link
              className={
                isTransparent
                  ? "border border-transparent inline-flex items-center justify-center gap-[9px] rounded-[8px] font-semibold transition-all duration-200 ease-in-out whitespace-nowrap hover:-translate-y-px px-[12px] py-[8px] text-[14px] max-[600px]:hidden bg-transparent text-white/90 hover:text-white hover:bg-white/10 hover:border-white/25"
                  : buttonClasses({
                    variant: "ghost",
                    size: "sm",
                    className: "max-[600px]:hidden",
                  })
              }
              to="/login"
            >
              Log in
            </Link>
            <Link
              className={
                isTransparent
                  ? "border inline-flex items-center justify-center gap-[9px] rounded-[8px] font-semibold transition-all duration-200 ease-in-out whitespace-nowrap hover:-translate-y-px px-[12px] py-[8px] text-[14px] bg-white/10 border-white/40 text-white hover:bg-white hover:text-navy hover:border-white"
                  : buttonClasses({ variant: "primary", size: "sm" })
              }
              to="/register"
            >
              Get started <Icon name="ArrowUpRight" size={15} />
            </Link>
          </div>

          <button
            type="button"
            className={`hidden border-0 bg-transparent max-[850px]:block transition-colors duration-300 ${isTransparent ? "text-white" : "text-navy"
              }`}
            onClick={() => document.body.classList.toggle("menu-open")}
          >
            <Icon name="Menu" />
          </button>
        </header>
      </Container>
    </div>
  );
};

export default Header;
