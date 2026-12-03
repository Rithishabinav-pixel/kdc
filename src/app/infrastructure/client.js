"use client";


import Link from "next/link";
import styles from "./infrastructure.module.css";
import Image from "next/image";
import CountUp from "react-countup";
import Capabilities from "../components/Capabilities";
import GsapTitle from "../components/GsapTitle";

const capabilitiesData = [
    {
        id: 1,
        title: "Injection Moulding",
        description: "Precision-engineered packaging components designed to meet the functional and aesthetic requirements of beauty and personal care products.",
        img: "/assets/img/prd-img-1.webp", 
      },
      {
        id: 2,
        title: "Metallisation", 
        description: "Premium metallic finishes that enhance packaging appeal, adding depth, visual distinction and a refined look to beauty products.",
        img: "/assets/img/prd-img-2.webp",
      },
      {
        id: 3,
        title: "Screen Printing",
        description: "Packaging decoration that brings brand identities to life through clear graphics, precise detailing and consistent visual presentation.",
        img: "/assets/img/prd-img-3.webp",
      },
      {
        id: 4,
        title: "Hot Foil Stamping",
        description: "Distinctive foil accents that add a premium finish to cosmetic packaging, enhancing visual appeal through refined metallic detailing.",
        img: "/assets/img/prd-img-4.webp",
      },
      {
          id: 5,
          title: "Packaging Design and Engineering",
          description: "Global design expertise and engineering knowledge come together to develop packaging that balances aesthetics, functionality and manufacturing requirements.",
          img: "/assets/img/prd-img-5.webp",
      },
      {
        id: 6,
        title: "Formulation Innovation",
        description: "Formulation expertise and research capabilities support the development of skincare and haircare products shaped around evolving brand needs and consumer expectations.",
        img: "/assets/img/prd-img-3.webp",
      },
      {
        id: 7,
        title: "Product Development",
        description: "A connected approach to formulation and packaging helps brands translate product concepts into considered solutions, ready to progress towards manufacturing.",
        img: "/assets/img/prd-img-4.webp",
      },
]

export default function infrastructure() { 

    return (

        <>
        
        <section className={styles.infrst_hro}>

            <div className="container">

                <div className="row align-items-center justify-content-between">

                    <div className="col-sm-12 col-lg-7 col-xl-7 col-xxl-7" data-aos="fade-right">

                        <h1 className={`bnr_titl ${styles.clr_wht}`}>World-Class Manufacturing for Leading Beauty Brands.</h1>

                        <p className={styles.clr_wht}>
                        A trusted contract manufacturing partner for global and Indian beauty brands, Clarion delivers high-quality, scalable and compliant solutions across a wide range of personal care, beauty and cosmetics categories.
                        </p>

                        <h4>Key Manufacturing Strengths</h4>

                         <div className={styles.hero_lst}>

                              <div className={styles.str_crd}>

                                <Image src="/assets/img/network-icn.webp" alt="" width={60} height={60} />
                                
                                <p>Multi-Category & Multi-Format Capabilities</p>

                              </div>
                              <div className={styles.str_crd}>

                                <Image src="/assets/img/scalability.webp"  alt="" width={60} height={60} />
                                
                                <p>Scalable & Flexible Operations</p>

                              </div>
                              <div className={styles.str_crd}>

                                <Image src="/assets/img/global-icn.webp"  alt="" width={60} height={60} />
                                
                                <p>Global Quality Standards & Compliance</p>

                              </div>
                              <div className={styles.str_crd}>

                                <Image src="/assets/img/responsible-icn.png"  alt="" width={60} height={60} />
                                
                                <p>Responsible & Sustainable Manufacturing</p>

                              </div>
                           
                         </div>

                        {/* <Link href="/contact-us" className="wht_btn"> <span>Contact Us</span> <Image src="/assets/img/blu-arr.svg" alt="" width={24} height={24}/></Link> */}
                    
                    </div>

                    <div className="col-sm-12 col-lg-5 col-xxl-5">

                       <div className={styles.infrst_hro_img} data-aos="fade-left">

                             <Image src="/assets/img/infrastructure_img-nw.webp" alt="" width={767} height={669} />

                       </div>

                    </div>

                </div>

            </div>

        </section>

        <section className={`common_spc ${styles.mnft}`}>
     
            <div className="container p-0">

                <div className="row p-0">

                   <div className="col-xxl-6">

                   <GsapTitle className="blk_cmmn_tit">
            
                   A New Era in Premium Beauty Packaging Manufacturing.
 

                    </GsapTitle>

                     

                   </div>

                </div>

                <div className="row justify-content-between align-items-center p-0">

                     <div className="col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xxl-6">

                        <div className={styles.mnft_img} data-aos="fade-right">

                            <Image src="/assets/img/new-era-img.webp" alt="" width={747} height={498} />

                        </div>

                     </div>
                     <div className="col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xxl-5">

                        <div className={styles.mnft_cnt}>

                            <p data-aos="fade-up">
                            The upcoming greenfield manufacturing facility at Bhilad, Gujarat, marks a significant milestone in the kdc/one Clarion Beauty partnership, bringing global packaging technology and engineering expertise closer to India's growing beauty and personal care industry.<br /><br />
Designed to manufacture premium cosmetic packaging, the facility will feature advanced injection moulding, metallisation, screen printing and hot foil stamping capabilities, combining sophisticated aesthetics with functionality, precision and quality.<br /><br />
With a planned area of approximately <strong>145,000 sq. ft.</strong> and a projected workforce of over <strong>200 people,</strong> the facility aims to establish a scalable manufacturing platform serving leading Indian and international beauty brands.

                            </p>

                             {/* <div className={styles.mnft_cuntr}>

                                 <div className={styles.cntr_crd} data-aos="fade-up">

                                    <p> ~ <CountUp end={145000} duration={2} enableScrollSpy scrollSpyOnce={false}/> sq. ft.</p>

                                     <h3>Planned Area</h3>

                                 </div>

                                 <div className={styles.cntr_crd} data-aos="fade-up" data-aos-delay="200">

                                    <p> <CountUp end={1000} duration={2} enableScrollSpy scrollSpyOnce={false}/> +</p>

                                     <h3>Workforce strength</h3>

                                 </div>

                                 <div className={styles.cntr_crd} data-aos="fade-up" data-aos-delay="400">

                                    <p> <CountUp end={235000} duration={2} enableScrollSpy scrollSpyOnce={false}/> + MT</p>

                                    <h3>Annual production capacity</h3>

                                 </div>

                                 <div className={styles.cntr_crd} data-aos="fade-up" data-aos-delay="600">

                                    <p> <CountUp end={1001} duration={2} enableScrollSpy scrollSpyOnce={false}/> +</p>

                                    <h3>SKUs produced annually</h3>

                                 </div>

                             </div> */}
                        
                        </div>
                        
                     </div>

                </div>

            </div>

        </section>

        {/* <section className={`common_spc ecru_wht pe-0 ps-0`} id="capability">

           <div className="container">

              <div className="row justify-content-center">

                 <div className="col-sm-10 col-md-10 col-lg-10 col-xxl-7">
  
                     <h2 className="blk_cmmn_tit text-center" data-aos="fade-up">Core Manufacturing Capabilities</h2>

                 </div>
                 
              </div>

           </div>

           <div className="container-fluid p-0">

             <Capabilities CapData={capabilitiesData} />

           </div>

        </section> */}

        <section className={`common_spc pt-0 ${styles.cmn_section}`}>

          <div className="container p-0">

              <div className="row align-items-center justify-content-between">
 
                  <div className="col-sm-12 col-md-12 col-lg-6 col-xxl-6" data-aos="fade-right">

                    <GsapTitle className="blk_cmmn_tit">
            
                    Building Beauty with Responsibility in Mind

                    </GsapTitle>

                     

                      <p>
                      As our Gujarat facility takes shape, we are building on the sustainability commitments and responsible business practices of our parent companies, kdc/one and Clarion Group. Their established approaches to environmental responsibility, governance and community development provide a foundation as we work towards defining our own priorities for responsible manufacturing and packaging.<br /><br />
Our approach will continue to evolve as the facility develops. In the meantime, we are drawing on our parent companies’ experience to inform our approach to responsible manufacturing and packaging. 

</p>

                  </div>
                  <div className="col-sm-12 col-md-12 col-lg-6 col-xxl-5">

                    <div className={styles.slr_img} data-aos="fade-up">

                       <Image src="/assets/img/solor_img.webp" alt="" width={620} height={620} />

                    </div>

                  </div>

              </div>

          </div>

        </section>

        
        </>

    )

}