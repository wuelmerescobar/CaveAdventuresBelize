import * as React from "react"
import * as styles from "../../less/styles.scss"
import "./all-tours.scss"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

import Layout from "../../components/details-layout"
import Seo from "../../components/seo"


import Tours from "./components/listings"



const TourListings = () => (
  <Layout>
    <Seo title="Upsidedown Tours | Upsidedown Tours All Adventures " />
    <Tours/>
  </Layout>
)

export default TourListings;
