import React, { useRef, useEffect, useContext } from "react";
import { Container, Row, Button } from "reactstrap";
import { NavLink, Link, useNavigate } from "react-router-dom";
import logo from "./../../assets/images/logo.png";
import "./header.css";
import { AuthContext } from "../../context/AuthContext";
import { use } from "react";

const nav_links = [
  {
    path: "./home",
    display: "Home",
  },
  {
    path: "/about",
    display: "About",
  },
  {
    path: "./tour",
    display: "Tours",
  },
];

const Header = () => {
  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { user, dispatch } = useContext(AuthContext);

  const logout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/");
  };

  const stickyHeaderFunc = () => {
    window.addEventListener("scroll", () => {
      if (
        document.body.scrollTop > 80 ||
        document.documentElement.scrollTop > 80
      ) {
        headerRef.current.classList.add(".sticky_header");
      } else {
        headerRef.current.classList.remove(".sticky_header");
      }
    });
  };

  useEffect(() => {
    stickyHeaderFunc();

    return window.removeEventListener("scroll", stickyHeaderFunc);
  });

  const toggleMenu = () => menuRef.current.classList.toggle("show_menu");
  return (
    <header className="header" ref={headerRef}>
      <Container>
        <Row>
          <div className="nav_wrapper d-flex align-items-center">
            {/* ============ logo ============ */}
            <div className="logo">
              <img src={logo} alt="" />
            </div>
            {/* ============ logo end============ */}
            {/* ============ menu start============ */}
            <div className="navigation" ref={menuRef} onClick={toggleMenu}>
              <ul className="menu d-flex align-items-center gap-5">
                {nav_links.map((item, index) => (
                  <li className="nav_item" key={index}>
                    <NavLink
                      to={item.path}
                      className={(navClass) =>
                        navClass.isActive ? "active_link" : ""
                      }
                    >
                      {item.display}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
            {/* ============ menu end============ */}
            <div className="nav_right d-flex align-items-center gap-4">
              <div className="nav_btns  d-flex align-items-center gap-4">
                {user ? (
                  <>
                    <NavLink
                      to="./Recommendation"
                      className={(navClass) =>
                        navClass.isActive ? "active_link" : ""
                      }
                      style={{
                        textDecoration: "none",
                        color: "#333",
                        fontWeight: 500,
                        fontSize: "1.2rem",
                        transition: "all 0.3s ease",
                        position: "relative",
                        marginRight: "20px", // optional spacing
                        fontFamily: "inherit", // to match other links
                      }}
                    >
                      Recommendation
                    </NavLink>
                    <NavLink
                      to="./my-bookings"
                      className={(navClass) =>
                        navClass.isActive ? "active_link" : ""
                      }
                      style={{
                        textDecoration: "none",
                        color: "#333",
                        fontWeight: 500,
                        fontSize: "1.2rem",
                        transition: "all 0.3s ease",
                        position: "relative",
                        marginRight: "20px", // optional spacing
                        fontFamily: "inherit", // to match other links
                      }}
                    >
                      My Bookings
                    </NavLink>
                    

                    <h5 className="mb-0">{user.username}</h5>
                    <Button className="btn btn-dark" onClick={logout}>
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button className="btn primary__btn">
                      <Link to="./login">Login</Link>
                    </Button>
                    <Button className="btn primary__btn">
                      <Link to="./register">Register</Link>
                    </Button>
                  </>
                )}
              </div>
              <span className="mobile_menu" onClick={toggleMenu}>
                <i class="ri-menu-line"></i>
              </span>
            </div>
          </div>
        </Row>
      </Container>
    </header>
  );
};

export default Header;
