import "./../less/styles.scss";
import "./../less/header.scss";

import * as React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"
import  FaFacebookF  from "../images/faFacebookF";
import  FaInstagram  from "../images/FaInstagram";

const MainLogo = "../images/UDT-Main-Logo.png";



const Header = ({ siteTitle }) => (
  <header>
    <div className="top-bar row">
      <div className="contents">
      <div className="col-sm-6">
      <div className="contact-block">

          <a href="tel:635-8683" id="cell">
          <i class="fa fa-envelope" aria-hidden="true"></i>
          <span> info@upsidedowntours.com</span>
          </a>
          <a href="tel:635-8683" id="address">
          <i class="fa fa-phone" aria-hidden="true"></i>
          <span> +501 634-5385</span>
          </a>
        </div>
      </div>
     
      <div className="col-sm-6 social">
<ul className="social">
    <li>
      <a href="" target="_blank">
          <FaFacebookF/>
      </a>
    </li>
    <li>
      <a href="" target="_blank">
      <FaInstagram/>
      </a>
    </li>

</ul>
      </div>
      </div>
    </div>
  <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <a class="navbar-brand" href="#">  <StaticImage src={MainLogo} quality={60} formats={["auto", "webp", "avif"]} /></a>
  

  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>
  <div class="collapse navbar-collapse" id="navbarSupportedContent">

    <ul class="navbar-nav mr-auto">
      <li class="nav-item">
        <a class="nav-link" href="#">Home <span class="sr-only">(current)</span></a>
      </li>
      
      <li class="nav-item dropdown">
        <a class="nav-link dropdown-toggle" href="/all-tours" id="navbarDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
          Our Tours
        </a>
        <div class="dropdown-menu" aria-labelledby="navbarDropdown">
        <a class="dropdown-item" href="/all-tours">View All Tours</a>
        <a class="dropdown-item" href="/fishing-tours-in-belize-with-dgoldentours">Fishing</a>
        <a class="dropdown-item" href="/snorkeling-in-belize-with-dgolden-tours">Snorkeling</a>
        <a class="dropdown-item" href="/bioluminescence-tours-in-belize-with-dgolden-tours">Bioluminescence</a>
          <a class="dropdown-item" href="/birding-in-belize-with-dgolden-tous">Birding</a>
        
          <a class="dropdown-item" href="/jungle-atv-tours-in-belize-with-dgolden-tours">ATV Jungle Ride</a>
          <a class="dropdown-item" href="/horseback-riding-in-belize-with-dgolden-tours">Horseback Riding</a>
          <a class="dropdown-item" href="/mayflower-hike-and-bocawina-zipline-with-dgolden-tours">Zipline Tour</a>
          <a class="dropdown-item" href="/botanical-garden-and-spice-farm-in-belize-with-dgolden-tours">Spice Farm Tour</a>
          <a class="dropdown-item" href="/night-hike-in-belize-with-dgolden-tours">Night Hike</a>
    
          
          
        </div>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/charter-tours">Charters</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/about-us">About Us</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/contact-us">Contact Us</a>
      </li>
    </ul>
   
   
  </div>

</nav>
  </header>
)

export default Header


