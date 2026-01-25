import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { SwitchTransition, CSSTransition } from "react-transition-group";
import "./styles.css";
export default function Layout() {
  const location = useLocation();
  const nodeRef = React.useRef(null);
  console.log(location.pathname);

  return (
    <div>
      <Navbar />
      <SwitchTransition>
        <CSSTransition
          timeout={200}
          classNames="fade"
          key={location.pathname}
          nodeRef={nodeRef}
        >
          <div ref={nodeRef} className=" max-w-6xl mx-auto p-3">
            <Outlet />
          </div>
        </CSSTransition>
      </SwitchTransition>
    </div>
  );
}
