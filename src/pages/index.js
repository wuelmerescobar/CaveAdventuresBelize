import * as React from "react"
import { Link } from "gatsby"
import * as styles from "../less/styles.scss"
import { StaticImage } from "gatsby-plugin-image"
import "./home/home.scss"


import Layout from "../components/layout"
import Seo from "../components/seo"
import Hero from "./home/components/hero"
import Tours from "./home/components/tours"
import About from "./home/components/about"
import Service from "./home/components/services"
import Package from "./home/components/packages"
import Reviews from "./home/components/reviews"



const IndexPage = () => (
  <Layout>
    <div class="elfsight-app-794c5213-3423-4ade-b916-011cfa7aef72" data-elfsight-app-lazy></div>
    <Seo title="Home | Upsidedown Tours" />
    <Hero/>
    <Tours/>
    <About/>
    <Service/>
    <Package/>
    <Reviews/>

    
  
  </Layout>
)

export default IndexPage
