import React from 'react'
import { Link } from 'react-router-dom'
export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary w-100 fixed-top">
            <div className="container-fluid">
                <div className="navbar-brand d-flex justify-content-center align-items-center flex-row flex-wrap">
                <img src='/barabari.png' style={{ height: '25px', width: '25px' }} />
                <Link className="navbar-brand" to='/' >The Barabari</Link>
                </div>
                <div className="d-flex justify-content-between" style={{width:'86%'}}>
                    <ul className="navbar-nav mb-2 mb-lg-0 d-flex flex-row">
                        <li className="nav-item">
                            <Link className="nav-link active" aria-current="page" to='/'>Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active" to='/career'>Careers</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/">About</Link>
                        </li>
                    </ul>
                    {/* <form className="d-flex ms-3" role="search">
                        <input className="form-control me-2 w-75" type="search" placeholder=" 🔎 Search roles (e.g.React, design)" aria-label="Search" />
                        <button className="btn btn-outline-success" type="submit">Search</button>
                    </form> */}
                </div>
            </div>
        </nav>
    )
}
