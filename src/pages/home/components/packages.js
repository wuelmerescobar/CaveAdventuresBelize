import * as React from "react"
import { StaticImage } from "gatsby-plugin-image"
const rapelling = "../../../images/udt-package-1.png"
const kayak = "../../../images/udt-combo.png"



function Package() {
	return (
        
        <div class="packages-main">
            <div className="package-overlay">
            </div>
            <div className="package-content">
                <div className="row desktop">
                    <div className="col-sm-8">
                    <div className="row">
                        <div className="col-sm-6 first">
                        <div className="image">
                        <div className="overlay"></div>
                        <StaticImage src={rapelling} quality={60} formats={["auto", "webp", "avif"]} />
                          </div>
                            <div className="package-content">
                                <h1>Rio on Pools & <br /> Caracol</h1>
                                <span className="desc">
                                When will you visit Belize again? If ancient Maya civilization is something that has grabbed your attention, we encourage you to make up your mind, see and feel Caracol – you won’t regret it – and plunge into...</span> <br/>
                                <a href="/caracol-and-rio-n-pools-western-belize/">
                                    Book Now
                                </a>
                            </div>
                        </div>
                        <div className="col-sm-6 last">
                        <div className="image">
                        <div className="overlay"></div>
                        <StaticImage src={kayak} quality={60} formats={["auto", "webp", "avif"]} />
                        </div>
                        <div className="package-content">
                                <h1>Cave Tubing &<br /> Xunantunich</h1>
                                <span className="desc">
                                After the beautiful jungle scenery of the winding Hummingbird Highway and a short jungle walk, you get to spend approximately 2 ½ hours in the “underworld”. The limestone geology...</span><br/>
                                <a href="/xunantunich-maya-ruins-and-cave-tubing-san-ignacio-town/">
                                    Book Now
                                </a>
                            </div>
                        </div>
                    </div>
                    </div>
                    <div className="col-sm-4">
                         <h1>Take Advantage of Our Combo deals!</h1>
                         <span id="pack-desc">
                         Can’t decide on just one expedition? Get the best of both worlds. We have Belize’s best all-inclusive adventure packages that will satisfy the thrill seeker within.
                         </span><br/>
                         <a href="">
                            View All Packages
                         </a>
                    </div>
                </div>
                <div className="row mobile">
                <div className="col-sm-4">
                         <h1>Take Advantage of Our Combo deals!</h1>
                         <span id="pack-desc">
                         Can’t decide on just one expedition? Get the best of both worlds. We have Belize’s best all-inclusive adventure packages that will satisfy the thrill seeker within.
                         </span><br/>
                         <a href="">
                            View All Packages
                         </a>
                    </div>
                    <div className="col-sm-8">
                    <div className="row">
                        <div className="col-sm-6 first">
                        <div className="image">
                        <div className="overlay"></div>
                        <StaticImage src={rapelling} quality={60} formats={["auto", "webp", "avif"]} />
                          </div>
                            <div className="package-content">
                            <h1>Rio on Pools & <br /> Caracol</h1>
                                <span className="desc">
                                When will you visit Belize again? If ancient Maya civilization is something that has grabbed your attention, we encourage you to make up your mind, see and feel Caracol – you won’t regret it – and plunge into...</span> <br/>
                                <a href="/caracol-and-rio-n-pools-western-belize/">
                                    Book Now
                                </a>
                            </div>
                        </div>
                        <div className="col-sm-6 last">
                        <div className="image">
                        <div className="overlay"></div>
                        <StaticImage src={kayak} quality={60} formats={["auto", "webp", "avif"]} />
                        </div>
                        <div className="package-content">
                          <h1>Cave Tubing &<br /> Xunantunich</h1>
                                <span className="desc">
                                After the beautiful jungle scenery of the winding Hummingbird Highway and a short jungle walk, you get to spend approximately 2 ½ hours in the “underworld”. The limestone geology...
                                </span><br/>
                                <a href="/xunantunich-maya-ruins-and-cave-tubing-san-ignacio-town/">
                                    Book Now
                                </a>
                            </div>
                        </div>
                    </div>
                    </div>

                </div>


            </div>
        </div>

    );
}

export default Package;