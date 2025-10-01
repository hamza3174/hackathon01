import React from 'react';
import { Link } from 'react-router-dom';

const HelpSection = () => {
  return (
    <div className="help-section section-padding d-flex justify-content-center align-items-center">
      <div className="container d-flex justify-content-end">
        <div className="bg-light d-inline-block p-5 rounded">
          <h2 className="fw-bold">They Need Your Help</h2>
          <p>
            Sedac odio aliquet, fringilla odio eget, tincidunt nunc. Duis <br />
            aliquet pulvinar ante tempor etiam lacus eros
          </p>
          <p>
            Sedac odio aliquet, fringilla odio eget, tincidunt nunc. Duis <br />
            aliquet pulvinar ante tempor etiam lacus eros
          </p>
          <Link to="/auth/login">
          <button className="donate-btn btn btn-sm px-4 py-3 text-white fs-6 fw-bold">
            Donate in case
          </button>
          </Link>
        </div>

        
      </div>
    </div>
  );
};

export default HelpSection;
