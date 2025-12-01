
import React from "react";
import './MyStyle.css';
import Dropdown from 'react-bootstrap/Dropdown';

function TopHeader({ onToggleMenu }) {
  return (
    <div className="row top-header">
      <div className="col col-md-3 logo">
        <h3>Furns</h3>
      </div>
      <div className="col col-md-8 d-flex justify-content-end icon-menu align-items-center">
        <ul className="list-unstyled pt-2 mb-1 d-flex align-items-center mb-0">
          <li><i className="fa fa-search pe-3" style={{ cursor: 'pointer' }}></i></li>
          <li><i className="fa fa-user pe-3" style={{ cursor: 'pointer' }}></i></li>
          <li>
            <Dropdown className="d-inline db">
              <Dropdown.Toggle style={{ background: 'transparent', border: 'none', padding: 0, color: 'black' }}>
                <i className="fa fa-shopping-cart pe-3"></i>
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item href="#">Order</Dropdown.Item>
                <Dropdown.Item href="#">Order Details</Dropdown.Item>
                <Dropdown.Item href="#">Track Order</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </li>

          <li className="d-lg-none ms-3">
          <button
              onClick={onToggleMenu}
              aria-label="Toggle navigation menu"
              className="btn btn-link p-0"
              style={{ color: "black", fontSize: "24px" }}>
                <i className="fa fa-bars"></i>
          </button>

          </li>
        </ul>
      </div>
    </div>
  );
}

export default TopHeader;

