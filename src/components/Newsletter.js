import { useEffect } from "react";
import { Col, Row, Alert } from "react-bootstrap";

export const Newsletter = () => {
  useEffect(() => {
    // Reserved for future updates (e.g., Mailchimp integration)
  }, []);

  return (
    <Col lg={12}>
      <div className="newsletter-bx wow slideInUp text-center">
        <Row className="justify-content-center">
          <Col lg={8}>
            <h3>Stay Updated with My Latest Work & Insights</h3>
            <Alert variant="warning" className="mt-3 coming-soon-alert">
              🚧 This section is under development — updates coming soon!
            </Alert>
          </Col>
        </Row>
      </div>
    </Col>
  );
};
