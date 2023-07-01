   
import * as React from "react"
import { Row, Col, Button } from "react-bootstrap"
import { graphql, Link, StaticQuery } from "gatsby"
import { navigate } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"
import { GatsbyImage } from "gatsby-plugin-image"


function Contact({data}) {

    return (
        <StaticQuery 
        query={graphql`
        query ContactUs{
            allGraphCmsPageContactUs {    
                edges {
                  node {
                    pageTitle
                    headerImage {
                      id
                      imageAltText
                      galleryImage {
                        gatsbyImageData(placeholder: BLURRED, quality: 60)
                        url
                      }
                    }
                  }
                }
              }
          }
        `}


    render={data => (   
            <div className="about">
         
                <div className="header">
                {data.allGraphCmsPageContactUs.edges.map(({ node: about }) => (
                <div className="header-image">
                <div className="header-overlay"></div>
                  <img src={about.headerImage.galleryImage.url}
                                        quality={60}
                                        formats={["auto", "webp", "avif"]}
                                        alt={about.headerImage.imageAltText}
                    />
                    <div className="header-text">
                        <h1>{about.pageTitle}</h1>
                    </div>
                
                </div> 
                ))}

                </div>
                <div className="info-main">
                <div class="elfsight-app-b6fb1f22-8dcd-4251-90dc-4f61508e8e1e"></div>
                </div>
            

            </div>
      )}
    />
  );
}

export default Contact;



