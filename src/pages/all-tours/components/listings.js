import * as React from "react"
import { graphql, Link, StaticQuery } from "gatsby"
import { navigate } from "gatsby"
import { GatsbyImage } from "gatsby-plugin-image"



function ToursList({data}) {

    return (
        <StaticQuery 
        query={graphql`
        query TourListings{
            allGraphCmsPageTours {
                edges {
                  node {
                    id
                    pageTitle
                    pageHeaderText {
                      html
                      markdown
                      raw
                      text
                    }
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

              allGraphCmsTours {
                edges {
                  node {
                    id
                    tourTitle
                    tourStatus
                  
                    displayPrice
                    tourLocation
                    slug
                    tourPrice{
                      html
                      text
                      raw
                    }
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
            <div className="hotel-listings">
               <div class="back-main">
                                
                              
                               
                              
                        </div>
                <div className="header">
                {data.allGraphCmsPageTours.edges.map(({ node: hotel }) => (
                <div className="header-image">
                <div className="header-overlay"></div>
                  <img src={hotel.headerImage.galleryImage.url}
                                        quality={60}
                                        formats={["auto", "webp", "avif"]}
                                        alt={hotel.headerImage.imageAltText}
                    />
                    <div className="header-text">
                        <h1>{hotel.pageTitle}</h1>
                    </div>
                
                </div> 
                ))}

                </div>
                
                <div className="listings">
                <div className="listings-content">
                <div className="featured-listings desktop">
                {data.allGraphCmsTours.edges.map(({ node: blockMap }) => ( 
                          
                        
                        <div className="data-wrapper" id={blockMap.id}>
                            <Link key={blockMap.slug} to={`/${blockMap.slug}`}>
                            <div className="item-box">
                                <div id="image-field">
                                    <GatsbyImage image={blockMap.tourImage.galleryImage.gatsbyImageData} alt={blockMap.tourImage.imageAltText} />
                                </div>
                                <div className="text-box">
                                     <span className="title"> <h2>{blockMap.tourTitle}</h2></span>
                                    
                                    <div id="price">
                                    <p>{blockMap.displayPrice}</p>
                                    </div>
                                   
                                    <div className="primary-info">
                                    
                                    <span className="location">
                                        
                                       
                                        Upsidedown Tours<br/>
                                        {blockMap.tourLocation}
                                       
                                    </span>
                                    <span className="desc">
                                        
                                       
                                       
                                       
                                        <div dangerouslySetInnerHTML={{ __html: blockMap.tourDescription.html }} />
                                       
                                    </span>
                                    </div>
                                    
                                </div>
                                <div className="view-tour">
                                    <a href={`/${blockMap.slug}`}>
                                            View Tour
                                    </a>
                                    </div>
                               
                              
                            </div>
                            </Link>
                        </div>
                     
                       
                        ))} 
                   

                    
                    </div>
                    <div className="featured-listings mobile">
                {data.allGraphCmsTours.edges.map(({ node: blockMap }) => ( 
                         
                        <div className="data-wrapper" id={blockMap.id}>
                            <Link key={blockMap.slug} to={`/${blockMap.slug}`}>
                            <div className="item-box">
                            <ul class="mobile-content">
                            <li>
                            <div id="image-field">
                            <GatsbyImage image={blockMap.tourImage.galleryImage.gatsbyImageData} alt={blockMap.tourImage.imageAltText} />
                                </div>
                            </li>
                            <li>
                            <div className="text-box">
                                  <span className="title"> {blockMap.tourTitle}</span>
                                 
                                    <div id="price">
                                    <p>{blockMap.displayPrice}</p>
                                    </div>
                                    
                                    <div className="primary-info">
                                   
                                    <span className="location">
                                     
                                        {blockMap.tourLocation}
                                        <a href="">View Tour</a>
                                    </span>
                                    </div>
                                </div>
                            </li>
                           </ul>
                            
                            
                            </div>
                            </Link>
                        </div>
                    
                        ))} 
                   

                    
                    </div>




                </div>
            </div>





            </div>
      )}
    />
  );
}

export default ToursList;



