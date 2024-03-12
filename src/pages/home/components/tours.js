import * as React from "react"
import { Carousel } from "react-bootstrap"
import { StaticQuery, graphql, Link } from "gatsby"
import { GatsbyImage } from "gatsby-plugin-image"
import { StaticImage } from "gatsby-plugin-image"

const tourImg = "../../../images/tours-main.png"

function Tours() {
	return (

        <StaticQuery 
        query={graphql`
        query Tours{
            allGraphCmsTours {
                edges {
                  node {
                    id
                    tourTitle
                    tourStatus
                    
                    tourLocation
                    slug
                    tourDescription {
                      html
                      text
                      raw
                    }
                    tourImage {
                      id
                      imageAltText
                      
                      galleryImage {
                        gatsbyImageData(placeholder: BLURRED, quality: 60)
                      }
                    }
                  }
                }
              }
           }                     
        `}
                
        render={data => (
        
        <div class="tours">
            <div className="row">
                <div id="border-hero-top">
                    <div className="top-content"></div>
                </div>
                <div id="border-hero-bottom">
                    <div className="bottom-content"></div>
                </div>
            <div className="col-sm-3">
                <div className="tours-icon">
                    <a href="">
                       Welcome To Belize<br/>Upside Down Tours! <br/><br/>
                   </a>
                   <span class="second-line">
Welcome to “The Jewel”, 
welcome to Belize and venture outside with us. Let us together open this new window to adventure, through mellow and comfortable days and through high adventure tourism where risk and danger are properly measured and managed to show you the best of Belize.<br/>
                    <a href="/all-tours/">View All Tours</a>
                   </span>
                </div>
            </div>
            <div className="col-sm-9">
                 <div id="carouselExampleControls" class="carousel slide" data-ride="carousel">
                    <div class="carousel-inner">
                        <div class="carousel-item active">
                        <div class="cards-wrapper">
                        {data.allGraphCmsTours .edges.map(({ node: country }) => (
                            <Link  to={`/${country.slug}`}>
                                <div  key={country.id}>
                                {country.tourStatus?.includes("Featured")
                                ?
                                <div class="card">
                                    
                                    <div class="card-body">
                                    <div className="overlayMain">
                                    <div className="overlay">
                                    <a href="#" class="btn btn-primary">View Tour</a>
                                    </div>
                                    </div>
                                    <GatsbyImage image={country.tourImage.galleryImage.gatsbyImageData}
                                        quality={60}
                                        formats={["auto", "webp", "avif", "png", "jpg"]}
                                        alt={country.tourImage.imageAltText}
                                    />

                                    <div><h2>{country.tourTitle}</h2></div>
                                    
                                    </div>
                                </div>
                                 :
                                  <></>
                                 }
                                 </div>
                             </Link>
                                 ))}

                            </div>
                        </div>
         
                        <div class="carousel-item">
                        <div class="cards-wrapper">
                        {data.allGraphCmsTours .edges.map(({ node: country }) => (
                            <Link  to={`/${country.slug}`}>
                                <div  key={country.id}>
                                {country.tourStatus?.includes("Normal")
                                ?
                                <div class="card">
                                    
                                    <div class="card-body">
                                    <div className="overlayMain">
                                    <div className="overlay">
                                    <a href="#" class="btn btn-primary">View Tour</a>
                                    </div>
                                    </div>
                                    <GatsbyImage image={country.tourImage.galleryImage.gatsbyImageData}
                                        quality={60}
                                        formats={["auto", "webp", "avif", "png", "jpg"]}
                                        alt={country.tourImage.imageAltText}
                                    />

                                    <div><h2>{country.tourTitle}</h2></div>
                                    
                                    </div>
                                </div>
                                 :
                                  <></>
                                 }
                                 </div>
                             </Link>
                                 ))}

                            </div>
                        </div>

                        <div class="carousel-item">
                        <div class="cards-wrapper">
                        {data.allGraphCmsTours .edges.map(({ node: country }) => (
                            <Link  to={`/${country.slug}`}>
                                <div  key={country.id}>
                                {country.tourStatus?.includes("Regular")
                                ?
                                <div class="card">
                                    
                                    <div class="card-body">
                                    <div className="overlayMain">
                                    <div className="overlay">
                                    <a href="#" class="btn btn-primary">View Tour</a>
                                    </div>
                                    </div>
                                    <GatsbyImage image={country.tourImage.galleryImage.gatsbyImageData}
                                        quality={60}
                                        formats={["auto", "webp", "avif", "png", "jpg"]}
                                        alt={country.tourImage.imageAltText}
                                    />

                                    <div><h2>{country.tourTitle}</h2></div>
                                    
                                    </div>
                                </div>
                                 :             
                                  <></>
                                 }
                                 </div>
                             </Link>
                                 ))}

                            </div>
                        </div>
                    
                    
                    </div>
                    <a class="carousel-control-prev" href="#carouselExampleControls" role="button" data-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="sr-only">Previous</span>
                    </a>
                    <a class="carousel-control-next" href="#carouselExampleControls" role="button" data-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="sr-only">Next</span>
                    </a>
                    </div>
                    </div>
                </div>
        </div>
         )}
         />
    );
}

export default Tours;