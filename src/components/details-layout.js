import * as React from "react"
import PropTypes from "prop-types"
import "./../less/styles.scss";
import "./../less/details-header.scss";
import 'bootstrap/dist/css/bootstrap.css';
import Header from "./details-header";
import Footer from "./footer";


import { useStaticQuery, graphql } from "gatsby"




const DetailsLayout = ({ children }) => {
  const data = useStaticQuery(graphql`
    query DetailsSiteTitleQueryAll {
      site {
        siteMetadata {
          title
        }
      }
    }
  `)

  return (
    <>
        <div className="App">
      <Header />
            <div className="content">
                <div>
                  
                    <main>{children}</main>
                </div>
            </div>
            <Footer />
            
            
        </div>
    </>
);
}

DetailsLayout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default DetailsLayout
