  import React from 'react';
  
  import { Link,Outlet} from 'react-router-dom';  
  import '../assets/css/bootstrap.min.css';
   import '../assets/css/navbar.css';
  import '../assets/plugins/toastr/toatr.css';
  import '../assets/plugins/select2/css/select2.min.css';
  import '../assets/css/style.css';
  
  import { useEffect } from 'react';
  import { useState } from 'react';
  import { FaRegStar, FaHistory, FaRegBell } from "react-icons/fa";
import { MdOutlineLightMode } from "react-icons/md";
import { TbLayoutSidebarLeftExpand } from "react-icons/tb";
import { FiMaximize } from "react-icons/fi"
  
import Offcanvas from 'react-bootstrap/Offcanvas';
  
  
  const Navbar = () => {

    const [darkMode, setDarkMode] = useState(false);

    const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

  // ... your existing state variables

  const toggleMobileDropdown = () => {
    setMobileDropdownOpen(!mobileDropdownOpen);
  };
const [projectsOpen, setProjectsOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);

    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

      
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    document.body.classList.toggle('menu-opened', !menuOpen);
  };
  useEffect(() => {
    const handleOverlayClick = () => {
      setMenuOpen(false);
      document.body.classList.remove('menu-opened');
    }; 
    if (menuOpen) {
      document.body.insertAdjacentHTML('beforeend', '<div class="sidebar-overlay opened"></div>');
      document.querySelector('.sidebar-overlay').addEventListener('click', handleOverlayClick);
    } else {
      const overlay = document.querySelector('.sidebar-overlay');
      if (overlay) {
        overlay.remove();
      }
    }
    return () => {
      const overlay = document.querySelector('.sidebar-overlay');
      if (overlay) {
        overlay.removeEventListener('click', handleOverlayClick);
        overlay.remove();
      }
    };
  }, [menuOpen]);

   
  const toggleDarkMode = () => {
    if (darkMode) {
      document.body.classList.remove("dark-mode");
    } else {
      document.body.classList.add("dark-mode");
    }
    setDarkMode(!darkMode);
  };

    const notifications = [
    { 
      id: 1, 
      title: 'You have a bug that needs...', 
      time: 'Just now',
      icon: '🐞'
    },
    { 
      id: 2, 
      title: 'New user registered', 
      time: 'by minutes ago',
      icon: '👤'
    },
    { 
      id: 3, 
      title: 'You have a bug that needs...', 
      time: '12 hours ago',
      icon: '🐞'
    },
    { 
      id: 4, 
      title: 'And Lane subscribed to you', 
      time: 'Today, 11:59 AM',
      icon: '➕'
    }
  ];

  const activities = [
    { 
      id: 1, 
      title: 'Released a new version', 
      time: 'by minutes ago',
      icon: '🚀'
    },
    { 
      id: 2, 
      title: 'Submitted a bug', 
      time: '12 hours ago',
      icon: '🐛'
    },
    { 
      id: 3, 
      title: 'Modified A data in Page X', 
      time: 'Today, 11:59 AM',
      icon: '✏️'
    },
    { 
      id: 4, 
      title: 'Deleted a page in Project X', 
      time: 'Feb 2, 2023',
      icon: '🗑️'
    }
  ];

  const contacts = [
    { id: 1, name: 'Natali Craig', initial: 'N' },
    { id: 2, name: 'Drew Cano', initial: 'D' },
    { id: 3, name: 'Orlando Diggs', initial: 'O' },
    { id: 4, name: 'And Lane', initial: 'A' },
    { id: 5, name: 'Kate Morrison', initial: 'K' },
    { id: 6, name: 'Koray Okamus', initial: 'K' }
  ];

 
  const getColorFromInitial = (initial) => {
    const colors = [
      '#E85382', '#E85382', 
      '#39CAC4', '#39CAC4', 
      '#FFC107', '#FFC107', 
      '#2196F3', '#2196F3'  
    ];
    const index = initial.charCodeAt(0) % colors.length;
    return colors[index];
  };
    return (
      <div className={`main-wrapper ${menuOpen ? 'slide-nav' : ''}`}>
      <div className="header">
        <div className="header-left active">
          <Link to="/index" className="logo logo-normal d-flex align-items-center">
            <img
              className="mx-2"
              src={'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'}
              alt="Logo"
              style={{ width: "50px", height: "50px" }}
            />
            <span className="fw-bold text-dark d-none d-md-block">Bye Wind</span>
          </Link>
        </div>
        
        <ul className="nav user-menu d-none d-md-flex">
          <li className="nav-item nav-searchinputs">
            <div className="top-nav-search">
              <a href="#" className="responsive-search">
                <i className="fa fa-search"></i>
              </a>
              <TbLayoutSidebarLeftExpand size={20} className="me-3 text-dark" />
              <FaRegStar size={18} className="me-3 text-dark" />
              <span className="me-2 text-secondary fw-bold">Dashboards</span>
              <span className="text-dark fw-bold">/ Default</span>
            </div>
          </li>
          
          <div className="me-3 position-relative d-none d-lg-block">
            <input
              type="text"
              className="form-control bg-light text-dark border-0 ps-4"
              placeholder="Search"
              style={{ width: "160px", fontSize: "0.85rem" }}
            />
            <i
              className="fa fa-search position-absolute"
              style={{
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: "0.85rem",
                color: "#aaa",
              }}
            ></i>
          </div>

          <MdOutlineLightMode size={18} onClick={toggleDarkMode} style={{ cursor: "pointer" }} className="me-3" />
          <FaHistory size={18} className="me-3" />
          <FaRegBell onClick={handleShow} size={18} className="me-3" />
          <FiMaximize size={18} className="me-3" /> 
        </ul>
        
        {/* Mobile dropdown menu for small screens */}
        <div className="nav-item dropdown mobile-user-menu d-md-none">
          <a
            href="#" 
            className="nav-link dropdown-toggle" 
            onClick={toggleMobileDropdown}
            style={{ cursor: 'pointer' }}
          >
            <i className="fa fa-ellipsis-v"></i>
          </a>
          
          {mobileDropdownOpen && (
            <div className="dropdown-menu dropdown-menu-right show" style={{ 
              position: 'absolute', 
              right: 0, 
              top: '100%', 
              zIndex: 1000,
              minWidth: '200px'
            }}>
              <div className="d-flex justify-content-around p-2 border-bottom">
                <MdOutlineLightMode 
                  size={18} 
                  onClick={() => {
                    toggleDarkMode();
                    setMobileDropdownOpen(false);
                  }} 
                  style={{ cursor: "pointer" }} 
                />
                <FaHistory 
                  size={18} 
                  onClick={() => setMobileDropdownOpen(false)}
                  style={{ cursor: "pointer" }}
                />
                <FaRegBell 
                  size={18} 
                  onClick={() => {
                    handleShow();
                    setMobileDropdownOpen(false);
                  }} 
                  style={{ cursor: "pointer" }}
                />
                <FiMaximize 
                  size={18} 
                  onClick={() => setMobileDropdownOpen(false)}
                  style={{ cursor: "pointer" }}
                />
              </div>
              <Link className="dropdown-item" onClick={() => setMobileDropdownOpen(false)}>My Profile</Link>
              <Link className="dropdown-item" onClick={() => setMobileDropdownOpen(false)}>Settings</Link>
              <Link className="dropdown-item" onClick={() => {
                logout();
                setMobileDropdownOpen(false);
              }}>Logout</Link>
            </div>
          )}
        </div>
        
        <a id="mobile_btn" className="mobile_btn" href="#" onClick={toggleMenu}>
          <i className="fa fa-bars"></i>
        </a>
      </div>


<div className="sidebar" id="sidebar" style={{ width: "250px", backgroundColor: "#f8f9fa", minHeight: "100vh", padding: "20px 0" }}>
        <div className="sidebar-inner">
          <div className="sidebar-menu">
            <ul style={{ listStyle: "none", padding: "0", margin: "0" }}>
          
              <li style={{ marginBottom: "15px" }}>
                <div style={{ display: "flex", alignItems: "center", padding: "10px 15px" }}>
                  <h6 style={{ color: "#6c757d", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", margin: "0", flex: 1 }}>
                    Favorites
                  </h6>
                  <div style={{ display: "flex", alignItems: "center", color: "#019e93", fontSize: "14px", cursor: "pointer" }}>
                    <i className="fa fa-star-o" style={{ marginRight: "5px", fontSize: "12px" }}></i>
                    <span>Overview</span>
                  </div>
                </div>
                
                <ul style={{ listStyle: "none", padding: "0", margin: "0" }}>
                  <li style={{ padding: "5px 0" }}>
                    <div 
                      className="submenu-toggle" 
                      style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 15px 8px 30px", color: "#019e93", cursor: "pointer" }}
                      onClick={() => setProjectsOpen(!projectsOpen)}
                    >
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <i className="fa fa-folder" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                        <span>Projects</span>
                      </div>
                      <i className={`fa fa-angle-${projectsOpen ? "up" : "down"}`} style={{ fontSize: "14px" }}></i>
                    </div>
                    
                    {/* Dashboard section - always visible */}
                    <ul style={{ listStyle: "none", padding: "0", margin: "0", paddingLeft: "30px", display: "block" }}>
                      <li style={{ padding: "5px 0" }}>
                        <div 
                          className="submenu-toggle" 
                          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", color: "#019e93", cursor: "pointer" }}
                          onClick={() => setDashboardOpen(!dashboardOpen)}
                        >
                          <div style={{ display: "flex", alignItems: "center" }}>
                            <i className="fa fa-dashboard" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                            <span>Dashboard</span>
                          </div>
                          <i className={`fa fa-angle-${dashboardOpen ? "up" : "down"}`} style={{ fontSize: "14px" }}></i>
                        </div>
                        
                        {/* Dashboard options - always visible */}
                        <ul style={{ listStyle: "none", padding: "0", margin: "0", paddingLeft: "15px", display: "block" }}>
                          <li style={{ padding: "5px 0" }}>
                            <div style={{ display: "flex", alignItems: "center", padding: "8px 0", color: "#019e93", cursor: "pointer" }}>
                         <Link to='/'>     <i  className="fa fa-cog" style={{ marginRight: "10px", fontSize: "14px",color:"#019e93" }}></i>
                              <span style={{color:"#019e93"}}>Default</span></Link>
                            </div>
                          </li>
                          <li style={{ padding: "5px 0" }}>
                            <div style={{ display: "flex", alignItems: "center", padding: "8px 0", color: "#019e93", cursor: "pointer" }}>
                              <i className="fa fa-shopping-cart" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                              <span>eCommerce</span>
                            </div>
                          </li>
                          <li style={{ padding: "5px 0" }}>
                            <div style={{ display: "flex", alignItems: "center", padding: "8px 0", color: "#019e93", cursor: "pointer" }}>
                              <i className="fa fa-briefcase" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                              <span>Projects</span>
                            </div>
                          </li>
                          <li style={{ padding: "5px 0" }}>
                            <div style={{ display: "flex", alignItems: "center", padding: "8px 0", color: "#019e93", cursor: "pointer" }}>
                              <i className="fa fa-graduation-cap" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                              <span>Online Courses</span>
                            </div>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>

 
              <hr style={{ margin: "15px 0", borderColor: "#dee2e6" }} />

    
              <li>
                <h6 style={{ padding: "10px 15px", color: "#6c757d", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", margin: "0" }}>
                  Pages
                </h6>
                <ul style={{ listStyle: "none", padding: "0", margin: "0" }}>
                  <li style={{ padding: "5px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", padding: "8px 15px 8px 30px", color: "#019e93", cursor: "pointer" }}>
                      <i className="fa fa-user" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                      <span>User Profile</span>
                    </div>
                  </li>
                  <li style={{ padding: "5px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", padding: "8px 15px 8px 30px", color: "#019e93", cursor: "pointer" }}>
                      <i className="fa fa-eye" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                      <span>Overview</span>
                    </div>
                  </li>
                  <li style={{ padding: "5px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", padding: "8px 15px 8px 30px", color: "#019e93", cursor: "pointer" }}>
                      <i className="fa fa-briefcase" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                      <span>Projects</span>
                    </div>
                  </li>
                  <li style={{ padding: "5px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", padding: "8px 15px 8px 30px", color: "#019e93", cursor: "pointer" }}>
                      <i className="fa fa-bullhorn" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                      <span>Composigns</span>
                    </div>
                  </li>
                  <li style={{ padding: "5px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", padding: "8px 15px 8px 30px", color: "#019e93", cursor: "pointer" }}>
                      <i className="fa fa-file" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                      <span>Documents</span>
                    </div>
                  </li>
                  <li style={{ padding: "5px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", padding: "8px 15px 8px 30px", color: "#019e93", cursor: "pointer" }}>
                      <i className="fa fa-users" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                      <span>Followers</span>
                    </div>
                  </li>
                  <li style={{ padding: "5px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", padding: "8px 15px 8px 30px", color: "#019e93", cursor: "pointer" }}>
                      <i className="fa fa-cog" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                      <span>Account</span>
                    </div>
                  </li>
                  <li style={{ padding: "5px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", padding: "8px 15px 8px 30px", color: "#019e93", cursor: "pointer" }}>
                      <i className="fa fa-building" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                      <span>Corporate</span>
                    </div>
                  </li>
                  <li style={{ padding: "5px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", padding: "8px 15px 8px 30px", color: "#019e93", cursor: "pointer" }}>
                      <i className="fa fa-rss" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                      <span>Blog</span>
                    </div>
                  </li>
                  <li style={{ padding: "5px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", padding: "8px 15px 8px 30px", color: "#019e93", cursor: "pointer" }}>
                      <i className="fa fa-share-alt" style={{ marginRight: "10px", fontSize: "14px" }}></i>
                      <span>Social</span>
                    </div>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </div>

        <div className="container me-auto">
        <Outlet />  
        </div>
<Offcanvas show={show} onHide={handleClose} placement="end">
  <Offcanvas.Header closeButton>
    <Offcanvas.Title>Notifications</Offcanvas.Title>
  </Offcanvas.Header>
  <Offcanvas.Body>
    <div className="p-3 border-bottom">
        
            {notifications.map(notification => (
              <div key={notification.id} className="d-flex align-items-start mb-3">
                <div className="me-3 mt-1">
                  <span className="fs-5">{notification.icon}</span>
                </div>
                <div className="flex-grow-1">
                  <p className="mb-0">{notification.title}</p>
                  <small className="text-muted">{notification.time}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-bottom">
            <h6 className="fw-bold mb-3">Activities</h6>
            {activities.map(activity => (
              <div key={activity.id} className="d-flex align-items-start mb-3">
                <div className="me-3 mt-1">
                  <span className="fs-5">{activity.icon}</span>
                </div>
                <div className="flex-grow-1">
                  <p className="mb-0">{activity.title}</p>
                  <small className="text-muted">{activity.time}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3">
            <h6 className="fw-bold mb-3">Contacts</h6>
            {contacts.map(contact => (
              <div key={contact.id} className="d-flex align-items-center mb-3">
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: getColorFromInitial(contact.initial),
                    color: 'white',
                    fontWeight: 'bold'
                  }}
                >
                  {contact.initial}
                </div>
                <div>
                  <p className="mb-0">{contact.name}</p>
                </div>
              </div>
            ))}
          </div>
  

  </Offcanvas.Body>
</Offcanvas>

        <style>{`
        .sidebar {
   
  overflow-y: auto;
   display: block !important; 
}
 
.sub-menu {
  
  overflow-y: auto;
display: block !important; 
}
  ::-webkit-scrollbar-thumb {
    background: #D3D3D3 !important;
}
      `}</style>
      </div>
    );
  };

  export default Navbar;

  
