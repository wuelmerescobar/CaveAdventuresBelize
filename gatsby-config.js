/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-config/
 */

/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: `Upsidedown Tours Belize`,
    description: `We specialize in top-quality inland adventures that range from mellow sightseeing, 7-Mile Cave Kayaking, cave tubing, CAVE KAYAKING, birding, jungle, and archaeological tours to high-adventure caving and river expeditions.`,
    author: `Jose Urbina`,
    siteUrl: `https://upsidedowntours.com/`,
    keywords: `7 mile cave kayaking in belize, cave tubing in belize , belize, vacations in belize, caribbean, belize tours, things to do in belize, blue hole, bookings, caves in belize, birding, crystal cave belize, belize cave kayaking, crystal caves belize, crystal cave tubing belize, belize excursions, st herman's cave belize, tikal tours from belize, jungle survival belize, belize cave tubing excursion, bird watching in belize, tikal tours form belize`,
  },
  plugins: [
    `gatsby-plugin-image`,
    `gatsby-plugin-sass`,
    `gatsby-plugin-sitemap`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: 'gatsby-source-graphcms',
      options: {
        endpoint: "https://api-us-east-1-shared-usea1-02.hygraph.com/v2/clduv8tje0mh001rthkqx1431/master",
        token: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImdjbXMtbWFpbi1wcm9kdWN0aW9uIn0.eyJ2ZXJzaW9uIjozLCJpYXQiOjE2NzczODM1MTAsImF1ZCI6WyJodHRwczovL2FwaS11cy1lYXN0LTEtc2hhcmVkLXVzZWExLTAyLmh5Z3JhcGguY29tL3YyL2NsZHV2OHRqZTBtaDAwMXJ0aGtxeDE0MzEvbWFzdGVyIiwibWFuYWdlbWVudC1uZXh0LmdyYXBoY21zLmNvbSJdLCJpc3MiOiJodHRwczovL21hbmFnZW1lbnQuZ3JhcGhjbXMuY29tLyIsInN1YiI6ImI5OGVkYzc3LTE5MzYtNDAwNS05NmZjLWE3NmU1OWEwNTQzMSIsImp0aSI6ImNsZWt1dTA0dDFhczkwMXVwY2psYWh6ZmQifQ.gMsTVLYVFQjrq7bas4Smxb5lmqatcul8tgc9xkAYVvSuuJjrV9AqzASIiWJ-yj2ubtZesBDGZHKiczTBV16j3mSjsfqBQrf3SIfoBBfxhACmOeQ96PLKQJWZKvBckJlqWXIA8ByM05r8KjI7BYpd5KZQcofikXdiMVBOkdS4JF-rDftyEaUBN1CqqqE1ATheDEZkqvERzYeZJp1wy5TnPIkUOX2UUwzcG17OwOIblBK5iphgM_J44JROtzs5SS4WoboCiC0gHd9V833SqBcpOTq-XMQp1SPNp0E8c1P_1pZs5XOifn2vKUpqO9uQ3Foum6ugSPxNsMv5Uotlo4Btyw_aSYDEFEZs8MLFj1-8R7_BO2qGnj--eCe3z1aC7OLH8OraNrRAi0y0l70SJpZ1NxnbZpmqERmcxGdk3kQKgMO98BcWuTovOrV9q5vrmlXgGnvv_ccoOFuVQcFu0oTI5tZLB2T_s-5EckonOQ7oBIL7Fu6H9skHtktB108hvVYpMjZ7ELcORMvZ16NbfJTImicnkFR6cBh4qBvTaglpUbNt6qXZoXTXXXg5Zi9jimKl1vUc57lv2LeonQLOLmPT40nTzoj9wc6c5toTxAPZUM6YczBCPuJPepZB5aMLSgHyv0HJ8HNU8yNSv-qKf3i0dQ7a_DATMXLtE4X5rXbFR9A",
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {                             
      resolve: `gatsby-plugin-google-gtag`,
      options: {
          trackingIds: ['G-Q8C3K25V2Q'],
          pluginConfig: {
            head: true
          },
        },
      },
    {
      resolve: `gatsby-plugin-google-fonts`,
      options: {
        fonts: [
          `Nanum Myeongjo`,
        ],
        display: 'swap'
      }
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `gatsby-starter-default`,
        short_name: `starter`,
        start_url: `/`,
        background_color: `#663399`,
        // This will impact how browsers show your PWA/website
        // https://css-tricks.com/meta-theme-color-and-trickery/
        // theme_color: `#663399`,
        display: `minimal-ui`,
        icon: `src/images/UDT-Main-Logo.png`, // This path is relative to the root of the site.
      },
    },
  ],
}
