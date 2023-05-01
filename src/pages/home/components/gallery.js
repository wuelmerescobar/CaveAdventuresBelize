import * as React from "react"
import { StaticImage } from "gatsby-plugin-image"
const aboutImg = "../../../images/gallery1.jpg"
const aboutImg4 = "../../../images/gallery4.jpg"
const aboutImg1 = "../../../images/gallery2.jpg"
const aboutImg5 = "../../../images/gallery-6.jpg"



function Gallery() {
	return (
        
        <div class="Gallery-main">
            <div className="row">
                <div className="col-sm-4">
                    <h2>Lets Discover</h2>
                    <h1>Lets Know More About<br/>Upside Down Tours</h1>
                    <a href="">
                        Lets discover Us
                    </a>
                </div>
                <div className="col-sm-4">
                <StaticImage src={aboutImg} quality={60} formats={["auto", "webp", "avif"]} />
                </div>
                <div className="col-sm-4">
                <StaticImage src={aboutImg1} quality={60} formats={["auto", "webp", "avif"]} />
                 
                </div>
            </div>
            <div className="row">
            <div className="col-sm-4">
                <StaticImage src={aboutImg4} quality={60} formats={["auto", "webp", "avif"]} />
            </div>
            <div className="col-sm-8">
                <StaticImage src={aboutImg5} quality={60} formats={["auto", "webp", "avif"]} />
            </div>
            </div>
            
            
        </div>

    );
}

export default Gallery;