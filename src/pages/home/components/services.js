import * as React from "react"
import { Container, Carousel } from "react-bootstrap" 
import { StaticImage } from "gatsby-plugin-image"


function Service() {
	return (
        
        <div class="services">
            <div className="content-main"></div>
            <div className="row">
                <div className="col-sm-3 col-md-6 col-lg-3 second"></div>
                <div className="col-sm-3 col-md-6 col-lg-3 first">
                <container>
                <h2>Lets Discover</h2>
                <h1>Know More About What We Offer</h1>
                <p>D-Golden tours has mandate and that is make our guests happy and have an adventure of a lifetime...</p>
                <a href="/all-tours">Learn More </a>
                </container>
                </div>
                <div className="col-sm-3 col-md-6 col-lg-3 fourth"></div>
                <div className="col-sm-3 col-md-6 col-lg-3 third">
                    <container>
                    <h2>Memories</h2>
                <h1>Adventure & Exciting Tours</h1>
                <p>Need a Ride? D-Golden tours offers charters starting as low as 25 USD to various destinations of choice...</p>
                <a href="/charter-tours">Learn More </a>
                    </container>
                    </div>
                
            </div>
            <div className="row">
           
                <div className="col-sm-3 col-md-6 col-lg-3 sixth">
                    <container>
                    <h2>Shuttle Me</h2>
                <h1>Pickup & Drop Off Wherever You Are</h1>
                         <p>Check out our store while you are in Hopkins.  Gaurenteed friendly service.  Our store is full of crafts and artwork from local artists and...</p>
                         <a href="/gift-shop">Learn More </a>
                    </container>
                    
                    </div>
                    <div className="col-sm-3 col-md-6 col-lg-3 fifth"></div>
                
                <div className="col-sm-3 col-md-6 col-lg-3 eight">
                    <container>
                    <h2>Quality Service</h2>
                <h1>Friendly & Experienced Guides</h1>
                         <p>Our experienced guides are full of local knowledge that has been handed down through generations and are ready to share this with you...</p>
                         <a href="/about-us">Learn More </a>
                    </container>
                    </div>
                    <div className="col-sm-3 col-md-6 col-lg-3 seventh"></div>
            </div>
            
         </div>

    );
}

export default Service;                  