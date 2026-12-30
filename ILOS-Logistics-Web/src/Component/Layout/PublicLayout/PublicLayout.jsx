import { Outlet, Link } from "react-router-dom";
import Icon from "../../UI/Icons";
import { buttonClasses } from "../../UI/Button";
import Header from "./Header";
import Footer from "./Footer";

export default function PublicLayout() {
  return (
    <div className="bg-white">
      <Header />

      <Outlet />

      <Footer />
    </div>
  );
}
