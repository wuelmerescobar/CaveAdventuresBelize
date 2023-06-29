import * as React from "react"
import { StaticImage } from "gatsby-plugin-image"
const rapelling = "../../../images/rapelling.jpg"
const kayak = "../../../images/package-1.png"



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
                                <h1>Dreaming Giant</h1>
                                <span className="desc">
                                This is a very rewarding tour set into the canyoneering scenery of black granite rocks. The 1.5-hour hike to get to the falls presents a bit of a challenge so it is not a tour for everybody but the rewarding feeling at the end of the day is guaranteed.
                                </span> <br/>
                                <a href="">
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
                                <h1>Cave Kayaking</h1>
                                <span className="desc">
                                This is a very rewarding tour set into the canyoneering scenery of black granite rocks. The 1.5-hour hike to get to the falls presents a bit of a challenge so it is not a tour for everybody but the rewarding feeling at the end of the day is guaranteed.
                                </span><br/>
                                <a href="">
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
                                <h1>Dreaming Giant</h1>
                                <span className="desc">
                                This is a very rewarding tour set into the canyoneering scenery of black granite rocks. The 1.5-hour hike to get to the falls presents a bit of a challenge so it is not a tour for everybody but the rewarding feeling at the end of the day is guaranteed.
                                </span> <br/>
                                <a href="">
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
                                <h1>Cave Kayaking</h1>
                                <span className="desc">
                                This is a very rewarding tour set into the canyoneering scenery of black granite rocks. The 1.5-hour hike to get to the falls presents a bit of a challenge so it is not a tour for everybody but the rewarding feeling at the end of the day is guaranteed.
                                </span><br/>
                                <a href="">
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