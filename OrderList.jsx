import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Badge,
  Form,
  InputGroup,
} from "react-bootstrap";
import { FaSearch } from "react-icons/fa"; 
import { FaPlus } from "react-icons/fa6";
import { HiMiniArrowsUpDown } from "react-icons/hi2";
import { MdFormatLineSpacing } from "react-icons/md";

const OrderList = () => {
  const orders = [
    {
      id: "#CMR801",
      user: "Natali Craig",
      project: "Landing Page",
      address: "Meadow Lane Oakland",
      date: "Just now",
      status: "In Progress",
      color: "primary",
    },
    {
      id: "#CMR802",
      user: "Kate Morrison",
      project: "CRM Admin pages",
      address: "Larry San Francisco",
      date: "1 minute ago",
      status: "Complete",
      color: "success",
    },
    {
      id: "#CMR803",
      user: "Drew Cano",
      project: "Client Project",
      address: "Bagwell Avenue Ocala",
      date: "1 hour ago",
      status: "Pending",
      color: "warning",
    },
    {
      id: "#CMR804",
      user: "Orlando Diggs",
      project: "Admin Dashboard",
      address: "Washburn Baton Rouge",
      date: "Yesterday",
      status: "Approved",
      color: "info",
    },
    {
      id: "#CMR805",
      user: "Andi Lane",
      project: "App Landing Page",
      address: "Nest Lane Olivette",
      date: "Feb 2, 2023",
      status: "Rejected",
      color: "danger",
    },
  ];

  return (
    <div className="container-fluid">
      <div className="content mt-5">
        <Container>
          <h3 className="fw-bold text-dark">Orders List</h3>
          <Row>
            <Col lg={12} className="mb-4">
              <Card className="shadow-sm p-3">
                <Card.Body>
                   
                  {/* Header: Title + icons on left, Search on right */}
                  <div className="d-flex justify-content-between align-items-center mb-3 px-2">
                    
                    {/* Left: Title + Icons */}
                    <div className="d-flex align-items-center gap-3">
                       
                      <FaPlus size={18} style={{ cursor: "pointer" }} />
                      <MdFormatLineSpacing size={18} style={{ cursor: "pointer" }} />
                      <HiMiniArrowsUpDown size={18} style={{ cursor: "pointer" }} />
                    </div>

                    {/* Right: Search */}
                    <InputGroup style={{ width: "250px" }}>
                      <InputGroup.Text>
                        <FaSearch size={14} />
                      </InputGroup.Text>
                      <Form.Control placeholder="Search" />
                    </InputGroup>
                  </div>

                  {/* Table */}
                  <Table responsive hover className="align-middle">
                    <thead>
                      <tr className="fw-bold" style={{ color: "#232355" }}>
                        <th>Order ID</th>
                        <th>User</th>
                        <th>Project</th>
                        <th>Address</th>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((o, idx) => (
                        <tr key={idx}>
                          <td>{o.id}</td>
                          <td>{o.user}</td>
                          <td>{o.project}</td>
                          <td>{o.address}</td>
                          <td>{o.date}</td>
                          <td>
                            <Badge bg={o.color}>{o.status}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>

                  {/* Pagination */}
                  <div className="d-flex justify-content-end mt-3">
                    <nav>
                      <ul className="pagination pagination-sm mb-0">
                        <li className="page-item">
                          <a className="page-link" href="#!">
                            1
                          </a>
                        </li>
                        <li className="page-item">
                          <a className="page-link" href="#!">
                            2
                          </a>
                        </li>
                        <li className="page-item">
                          <a className="page-link" href="#!">
                            3
                          </a>
                        </li>
                        <li className="page-item">
                          <a className="page-link" href="#!">
                            4
                          </a>
                        </li>
                        <li className="page-item">
                          <a className="page-link" href="#!">
                            5
                          </a>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default OrderList;
