import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const revenueData = [
  { name: "Jan", current: 12, previous: 10 },
  { name: "Feb", current: 10, previous: 15 },
  { name: "Mar", current: 11, previous: 14 },
  { name: "Apr", current: 15, previous: 12 },
  { name: "May", current: 20, previous: 18 },
  { name: "Jun", current: 22, previous: 24 },
];

const revenueByLocation = [
  { location: "New York", revenue: 72, color: "#000000" },
  { location: "San Francisco", revenue: 39, color: "#6c757d" },
  { location: "Sydney", revenue: 25, color: "#0dcaf0" },
  { location: "Singapore", revenue: 61, color: "#0d6efd" },
];

// Using a high-quality world map from Unsplash
const worldMapImage = "https://images.rawpixel.com/image_png_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvam9iNjc5LTEyMy1wLWwxNjd4NHAzLnBuZw.png";

const DashBoardGraph = () => {
  return (
    <Container fluid className="">
      <Row className="align-items-stretch">
        {/* Left side - Graph */}
        <Col lg={8} className="mb-3 d-flex">
          <Card className="shadow-sm border-0 flex-fill">
            <Card.Body className="d-flex flex-column">
              <h6 className="fw-bold mb-3">
                Revenue &nbsp;
                <span className="text-dark">
                  ● Current Week <b>$58,211</b>
                </span>{" "}
                &nbsp;&nbsp;
                <span className="text-primary">
                  ● Previous Week <b>$68,768</b>
                </span>
              </h6>
              <div className="flex-grow-1">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="current"
                      stroke="black"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="previous"
                      stroke="#82caFA"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Right side - Revenue by Location with World Map */}
        <Col lg={4} className="d-flex">
          <Card className="shadow-sm border-0 flex-fill">
            <Card.Body className="d-flex flex-column">
              <h6 className="fw-bold mb-3">Revenue by Location</h6>
              
              {/* World Map Image */}
              <div className="mb-3 text-center">
                <img 
                  src={worldMapImage} 
                  alt="World Map" 
                  className="img-fluid rounded"
                  style={{ 
                    height: '140px', 
                    width: '100%', 
                    objectFit: 'cover',
                    filter: 'brightness(1.05) contrast(1.1)'
                  }}
                />
              </div>
              
              {/* Location Progress Bars */}
              <div className="flex-grow-1">
                {revenueByLocation.map((item, idx) => (
                  <div key={idx} className="mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <div className="d-flex align-items-center">
                        <span 
                          className="rounded-circle me-2"
                          style={{
                            width: "12px",
                            height: "12px",
                            backgroundColor: item.color,
                            display: "inline-block"
                          }}
                        ></span>
                        <span className="fw-medium">{item.location}</span>
                      </div>
                      <span className="fw-bold">{item.revenue}%</span>
                    </div>
                    <div 
                      className="progress mb-2" 
                      style={{ height: '8px', backgroundColor: '#e9ecef' }}
                    >
                      <div 
                        className="progress-bar" 
                        role="progressbar" 
                        style={{ 
                          width: `${item.revenue}%`, 
                          backgroundColor: item.color 
                        }}
                        aria-valuenow={item.revenue}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DashBoardGraph;