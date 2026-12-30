import React from "react";
import { MODULES } from "../../utils/constants";
import { Link, useLocation, useParams } from "react-router-dom";
import Icon from "../UI/Icons";

const CommonPageHeader = ({ rightContent }) => {
  const { slug } = useParams();
  const location = useLocation();

  const currentSlug = slug || location.pathname.split("/").filter(Boolean).pop();
  const module = MODULES.find((m) => m.slug === currentSlug);

  if (!module) {
    return null;
  }

  return (
    <>
      <div className="flex justify-between items-end gap-[20px] mb-[25px] max-[600px]:block">
        <div>
          <div className="flex items-center gap-[7px] text-[#9aa6b2] text-[14px]">
            <Link to="/app" className="text-[#4480aa]">
              Overview
            </Link>
            <Icon name="ChevronRight" size={13} />
            <span>{module.group}</span>
          </div>

          <h1 className="text-[27px] text-[#183653] my-[7px] max-[600px]:text-[24px]">
            {module.short}
          </h1>
          <p className="text-[14px] text-[#8190a0] m-0 leading-[1.6]">
            {module.description}
          </p>
        </div>

        <div className="flex gap-[8px] max-[600px]:mt-[16px]">
          {rightContent && (
            <div className="flex items-center gap-2">{rightContent}</div>
          )}
        </div>
      </div>

      <div className="flex justify-between text-[#8b98a5] text-[14px] -mt-[12px] mb-[18px] max-[600px]:block max-[600px]:leading-[2]">
        <span className="max-[600px]:flex">
          <b className="text-[#3778a6]">{module.id}</b> · Release{" "}
          {module.version}
        </span>
        <span className="flex items-center gap-[5px] max-[600px]:flex">
          <Icon name="ShieldCheck" size={14} /> Role-based access ready for
          integration
        </span>
      </div>
    </>
  );
};

export default CommonPageHeader;
