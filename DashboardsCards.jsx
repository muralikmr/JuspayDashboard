import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", value: 20 },
  { name: "Feb", value: 22 },
  { name: "Mar", value: 25 },
  { name: "Apr", value: 30 },
  { name: "May", value: 18 },
  { name: "Jun", value: 28 },
];

const DashboardsCards = () => {
  return (
    <Container fluid className="mt-5">
      {/* Dashboard Heading */}
      <Row className="mb-4">
        <Col>
          <h3 className="fw-bold text-dark">Dashboard</h3>
        </Col>
      </Row>

      <Row className="align-items-stretch"> {/* Ensure both columns stretch to same height */}
        {/* Left Side - 4 Boxes */}
        <Col lg={6} className="d-flex flex-column">
          <Row className="flex-grow-1"> {/* Make row grow to fill available space */}
            {/* Customers */}
            <Col md={6} className="mb-3 d-flex">
              <Card className="shadow-sm border-0 flex-fill" style={{backgroundColor:"#ADD8E6"}}>
                <Card.Body className="d-flex flex-column justify-content-between">
                  <div>
                    <small className="text-muted">Customers</small>
                    <h4 className="fw-bold">3,781</h4>
                  </div>
                  <span className="text-success">+11.01% ↑</span>
                </Card.Body>
              </Card>
            </Col>

            {/* Orders */}
            <Col md={6} className="mb-3 d-flex">
              <Link to="/orderslist" className="text-decoration-none flex-fill">
                <Card className="shadow-sm border-0 bg-light">
                  <Card.Body className="d-flex flex-column justify-content-between">
                    <div>
                      <small className="text-muted">Orders</small>
                      <h4 className="fw-bold">1,219</h4>
                    </div>
                    <span className="text-danger">-0.35% ↓</span>
                  </Card.Body>
                </Card>
              </Link>
            </Col>

            {/* Revenue */}
            <Col md={6} className="mb-3 d-flex">
              <Card className="shadow-sm border-0 bg-light flex-fill">
                <Card.Body className="d-flex flex-column justify-content-between">
                  <div>
                    <small className="text-muted">Revenue</small>
                    <h4 className="fw-bold">$695</h4>
                  </div>
                  <span className="text-success">+15.03% ↑</span>
                </Card.Body>
              </Card>
            </Col>

            {/* Growth */}
            <Col md={6} className="mb-3 d-flex">
              <Card className="shadow-sm border-0 flex-fill" style={{backgroundColor:"#D3D3D3"}}>
                <Card.Body className="d-flex flex-column justify-content-between">
                  <div>
                    <small className="text-muted">Growth</small>
                    <h4 className="fw-bold">30.1%</h4>
                  </div>
                  <span className="text-success">+6.08% ↑</span>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>

        {/* Right Side - Chart */}
        <Col lg={6} className="d-flex">
          <Card className="shadow-sm border-0 flex-fill">
            <Card.Body className="d-flex flex-column">
              <h6 className="mb-3">Projections vs Actuals</h6>
              <div className="flex-grow-1"> {/* This will make the chart container grow */}
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#82ca9d" barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardsCards;