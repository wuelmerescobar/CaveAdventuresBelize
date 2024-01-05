import * as React from "react"
import { StaticImage } from "gatsby-plugin-image"
const aboutImg = "../../../images/about.png"



function About() {
	return (
        
        <div class="about-main">
            <div className="about-overlay">
            </div>
            <div className="about-content">
                <h1>Why Us?</h1>
                <p>Our safe and responsible approach to adventure is what makes us unique. Our small team of expert guides and tour leaders 
combine many years of experience in adventure tourism. <br />We are located in central Belize, Cayo District, 8 Miles from the capital city Belmopan, through the admired natural beauty that surrounds the winding Hummingbird Highway. Our community is Armenia Village which is just four miles from the famous St. Herman’s Blue Hole National Park and 14 miles from Five Blues Lake National Park. We are also 45 minutes away from the world-famous ATM Cave (Actun Tunichil Muknal).<br/>
                We now approach Armenia Village, our senses are suddenly filled with joy as our eyes comb the landscape admiring its tremendous natural expression. Some of the best views of Central America and Belize extend from our location to the coast. Our geographic location for nature’s beauty and adventure is unrivaled through Central Belize.....
                </p>
                <a href="/about-us/">
                    Read More
                </a>
            </div>
        </div>

    );
}

export default About;