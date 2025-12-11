import PropTypes from 'prop-types'
import { Link } from 'react-router-dom';
export default function Navbar(props) {

  return (
      <nav className={`navbar navbar-expand-lg bg-body-tertiary `} 
      data-bs-theme={props.mode}
      >
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">{props.title}</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">{props.about}</Link>
            </li>
          </ul>
          {/* <form className="d-flex" role="search" data-bs-theme="light">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
            <button className="btn btn-outline-primary" type="submit" >Search</button>
          </form> */}
          <div className="form-check form-switch mx-1">
              <input className="form-check-input" onClick={(event) => props.togglered(event)} type="checkbox" role="switch" id="switchred"/>
              <label className={`form-check-label`} htmlFor="switchred">{props.red}</label>
          </div>
          <div className="form-check form-switch mx-1">
              <input className="form-check-input" onClick={(event) => props.toggleyellow(event)} type="checkbox" role="switch" id="switchyellow"/>
              <label className={`form-check-label`}htmlFor="switchyellow">{props.yellow}</label>
          </div>
          <div className="form-check form-switch mx-1">
              <input className="form-check-input" onClick={(event) => props.toggleblue(event)} type="checkbox" role="switch" id="switchblue"/>
              <label className={`form-check-label`} htmlFor="switchblue">{props.blue}</label>
          </div>
            <div className="form-check form-switch mx-1">
              <input className="form-check-input" onClick={props.toggledark} type="checkbox" role="switch" id="switchCheckDefault"/>
              <label className={`form-check-label ${props.mode === 'light'?'text-dark':'text-light'}`}htmlFor="switchdark">{props.name}</label>
      </div>
        </div>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  title: PropTypes.string,
  about: PropTypes.string,
};
