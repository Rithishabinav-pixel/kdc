"use client"; 

import Image from "next/image";
// import styles from "./page.module.css";
import CountUp from "react-countup";
import Link from "next/link";
import CommonSwiper from "./components/CommonSwiper";
import PackageSwiper from "./components/PackageSwiper";
import Capabilities from "./components/Capabilities";
import GsapTitle from "./components/GsapTitle";
import { useEffect, useRef, useState } from "react";



const ProductSlides = [
  {
   id:1,
   title: "Skincare",
   img: "/assets/img/skin_care_img.webp",
  },
   {
    id:2,
    title: "Haircare",
    img: "/assets/img/hair_care_img.webp", 
   },
  
]

const capabilitiesData = [
  {
    id: 1,
    title: "Injection Moulding",
    description: "Precision-engineered packaging components designed to meet the functional and aesthetic requirements of beauty and personal care products.",
    img: "/assets/img/injection-moduling-img.webp",
  },
  {
    id: 2,
    title: "Metallisation", 
    description: "Premium metallic finishes that enhance packaging appeal, adding depth, visual distinction and a refined look to beauty products.",
    img: "/assets/img/metallisation-img.webp",
  },
  {
    id: 3,
    title: "Screen Printing",
    description: "Packaging decoration that brings brand identities to life through clear graphics, precise detailing and consistent visual presentation.",
    img: "/assets/img/screen-printing-img.webp",
  },
  {
    id: 4,
    title: "Hot Foil Stamping",
    description: "Distinctive foil accents that add a premium finish to cosmetic packaging, enhancing visual appeal through refined metallic detailing.",
    img: "/assets/img/hot-foli-img.webp",
  },
  {
      id: 5,
      title: "Packaging Design and Engineering",
      description: "Global design expertise and engineering knowledge come together to develop packaging that balances aesthetics, functionality and manufacturing requirements.",
      img: "/assets/img/packing-design-img.webp",
  },
  {
    id: 6,
    title: "Formulation Innovation",
    description: "Formulation expertise and research capabilities support the development of premium skincare and haircare products shaped around evolving brand needs and consumer expectations.",
    img: "/assets/img/formulation-img.webp",
  },
  {
    id: 7,
    title: "Product Development & Manufacturing",
    description: "Global R&D capabilities supported by an expansive formula library across skincare/haircare, global innovation expertise and established local manufacturing footprint helps beauty and personal care brands create relevant solutions.",
    img: "/assets/img/product-development-img.webp",
  },
  
]




export default function Home() {

  const sliderRef = useRef(null);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    

      let carousel;

      const initSlider = async () => {

          const { default: BootstrapCarousel } =
              await import("bootstrap/js/dist/carousel");

          if (!sliderRef.current) return;

          carousel = new BootstrapCarousel(sliderRef.current, {
              interval: 5000,
              pause: "hover",
              wrap: true,
              touch: true
          });

          carousel.cycle();
      };

      initSlider();

      return () => {
          carousel?.dispose();
      };

  }, []);

  useEffect(() => {

    

    const checkScreen = () => {
      setIsMobile(window.innerWidth <= 767);
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);

    return () => {
      window.removeEventListener("resize", checkScreen);
    };


  }, [])



  return (

    <>


    <section className="slider_section">
 
      <div className="container p-0">

        <div className="row justify-content-between align-items-center">

           <div className="col-sm-12 col-lg-12 col-xl-12 col-xxl-12">
  
                <div id="home_slider" ref={sliderRef} className="carousel slide carousel-fade" data-bs-interval="3000">

                  {/* Indicators */}
 
                  <div className="carousel-indicators">

                    <button type="button" data-bs-target="#home_slider" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>

                    <button type="button" data-bs-target="#home_slider" data-bs-slide-to="1" aria-label="Slide 2"></button>

                    <button type="button" data-bs-target="#home_slider" data-bs-slide-to="2" aria-label="Slide 3"></button>

                  </div>

                  {/* Slides */}

                  <div className="carousel-inner">

                    <div className="carousel-item active">

                      <div className="container">

                         <div className="row g-2 align-items-center">

                             <div className="col-xl-5">

                                 <div className="slider_content">

                                  <h2 className="slider_caption">Beauty Innovation, Brought Closer to India.</h2>

                                  <p>From sophisticated formulations to precision engineered cosmetics packaging, we help beauty brands create market-ready products for Indian and global markets. </p>

                                  <Link href="/about" className="common_btn"> <span>Know More</span> <Image src="/assets/img/right_arrow_icn.svg" alt="Arrow" width={24} height={24}/></Link>


                                 </div>

                             </div>

                            <div className="col-xl-7">

                              <div className="slider_img_one">

                                    <Image src="/assets/img/hero-bnr-img.webp" width={815} height={850} alt="" className="img_rez" />

                              </div>

                            </div>

                         </div>

                      </div>

                    </div>

                    <div className="carousel-item">
                        
                        <div className="container">

                        <div className="row g-2 align-items-center">

                            <div className="col-xl-5">

                                <div className="slider_content">

                                <h2 className="slider_caption">Thoughtfully Crafted Solutions For <br />Beauty.</h2>

                                <p>At kdc/one Clarion Beauty, every small detail shapes the final product. We bring formulation science, world-class filling lines and packaging design and manufacturing expertise to create beauty solutions with purpose. </p>

                                <Link href="/products" className="common_btn"> <span>Know More</span> <Image src="/assets/img/right_arrow_icn.svg" alt="Arrow" width={24} height={24}/></Link>


                                </div>

                            </div>

                          <div className="col-xl-7">

                            <div className="slider_img_two">

                                  <Image src="/assets/img/hero-bnr-img-3.webp" width={815} height={850} alt="" className="img_rez" />

                            </div>

                          </div>

                        </div>

                        </div>

                         {/* <h2 className="slider_caption">Thoughtfully Crafted Solutions For Beauty.</h2>

                         <p>At kdc/one Clarion Beauty, every small detail shapes the final product. We bring formulation science, world-class filling lines and packaging design and manufacturing expertise to create beauty solutions with purpose. </p>

                         <Link href="/products" className="common_btn"> <span>Know More</span> <Image src="/assets/img/right_arrow_icn.svg" alt="Arrow" width={24} height={24}/></Link> */}

                    </div>

                    <div className="carousel-item">

                        <div className="container">

                        <div className="row g-2 align-items-center">

                            <div className="col-xl-5">

                                <div className="slider_content">

                                <h2 className="slider_caption">Where <br />Vision Meets Refined Craftsmanship. </h2>

                                <p>We bring advanced formulation expertise, refined packaging design and manufacturing capabilities to help beauty brands create distinctive, market relevant products.</p>

                                <Link href="/infrastructure" className="common_btn"> <span>Know More</span> <Image src="/assets/img/right_arrow_icn.svg" alt="Arrow" width={24} height={24}/></Link>


                                </div>

                            </div>

                          <div className="col-xl-7">

                            <div className="slider_img_three">

                                  <Image src="/assets/img/hero-bnr-img-4.webp" width={815} height={850} alt="" className="img_rez" />

                            </div>

                          </div>

                        </div>

                        </div>

                          {/* <h2 className="slider_caption">Where <br />Vision Meets Refined Craftsmanship. </h2>

                           <p>We bring advanced formulation expertise, refined packaging design and manufacturing capabilities to help beauty brands create distinctive, market relevant products.</p>
 
                           <Link href="/infrastructure" className="common_btn"> <span>Know More</span> <Image src="/assets/img/right_arrow_icn.svg" alt="Arrow" width={24} height={24}/></Link> */}

                    </div>

                  </div>

                  {/* <button className="carousel-control-prev" type="button" data-bs-target="#home_slider" data-bs-slide="prev">

                  <Image src="/assets/img/left-arrw-icn.svg" alt="Arrow" width={24} height={24}/>

                  </button>

                  <button className="carousel-control-next" type="button" data-bs-target="#home_slider" data-bs-slide="next">
                   
                  <Image src="/assets/img/right-arrw-icn.svg" alt="Arrow" width={24} height={24}/>

                  </button> */}

                </div>

           </div>

           {/* <div className="col-sm-12 col-lg-6 col-xl-6 col-xxl-5">
  
                <div className="slider_bnr">

                <Image src="/assets/img/hero-bnr-img.webp" alt="" width={800} height={834}/>

                </div>

           </div> */}

        </div>

      </div>      

    </section>

    {/* <section className="blue_marquee">

         <div className="marquee">

            <div className="marquee_inner">

               <p> <span> Indian Market Intelligence <Image src="/assets/img/clarion-fav.svg" alt="Logo" width={38} height={20}/> </span> <span> Formulation Expertise <Image src="/assets/img/clarion-fav.svg" alt="Logo" width={38} height={20}/> </span> <span> Advanced Packaging <Image src="/assets/img/clarion-fav.svg" alt="Logo" width={38} height={20}/> </span> <span> Scalable Manufacturing <Image src="/assets/img/clarion-fav.svg" alt="Logo" width={38} height={20}/> </span> <span> Quality-Led Delivery <Image src="/assets/img/clarion-fav.svg" alt="Logo" width={38} height={20}/> </span> <span> Scalable Manufacturing Quality-Led Delivery  <Image src="/assets/img/clarion-fav.svg" alt="Logo" width={38} height={20}/> </span> <span> Indian Market Intelligence <Image src="/assets/img/clarion-fav.svg" alt="Logo" width={38} height={20}/> </span> <span> Formulation Expertise <Image src="/assets/img/clarion-fav.svg" alt="Logo" width={38} height={20}/> </span> <span> Advanced Packaging <Image src="/assets/img/clarion-fav.svg" alt="Logo" width={38} height={20}/> </span> <span> Scalable Manufacturing <Image src="/assets/img/clarion-fav.svg" alt="Logo" width={38} height={20}/> </span> <span> Quality-Led Delivery <Image src="/assets/img/clarion-fav.svg" alt="Logo" width={38} height={20}/> </span> <span> Scalable Manufacturing Quality-Led Delivery  <Image src="/assets/img/clarion-fav.svg" alt="Logo" width={38} height={20}/> </span></p>

            </div>

          </div>

    </section> */}

    <section className="international_Expertise">

         <div className="container">

            <div className="row justify-content-between">

               <div className="col-lg-5">

                 <div data-aos="fade-up">

                      <GsapTitle className="wht_cmmn_tit">
            
                      Global Expertise. <br />Deep Indian Market Insight. 

                      </GsapTitle>
  
                      

                       <Link href="/about" className="common_btn"> <span>Know More</span> <Image src="/assets/img/right_arrow_icn.svg" alt="Arrow" width={24} height={24}/></Link>

                 </div>

               </div>

               <div className="col-lg-3">

                  <div className="cmmn_cnt mrg_tp_spc_one rltv">

                  

                     <div className="arrw_one">

                     {/* <Image src="/assets/img/arrow-one.svg" className="arrw_one" alt="Arrow" width={270} height={30}/> */}

                     <svg width="270" height="28" viewBox="0 0 289 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                         <circle cx="18" className="crc_one" cy="18" r="12" fill="#fff"/>
                         <circle cx="18" className="crc_two" cy="18" r="17.5" stroke="#fff"/>
                         <path id="myPath" className="drawLoop" d="M36 18H39.4444M284 18H280.555M46.3333 18H53.2222M60.1111 18H67M73.8889 18H80.7778M87.6667 18H94.5556M101.444 18H108.333M115.222 18H122.111M129 18H135.889M142.778 18H149.667M156.556 18H163.444M170.333 18H177.222M184.111 18H191M197.889 18H204.778M211.667 18H218.555M225.444 18H232.333M239.222 18H246.111M253 18H259.889M266.778 18H273.667" stroke="#fff"/>
                         <circle cx="284" className="crc_three" cy="18" r="5" fill="#fff"/>
                      </svg>

                     </div>
                        
                      <p data-aos="fade-up" data-aos-delay={isMobile ? "0" : "1100"}>kdc/one brings global formulation, innovation and packaging design expertise to help brands develop distinctive beauty and personal care products. Its technical expertise supports product development and premium packaging solutions. </p>

                  </div>
                  
               </div>

               <div className="col-lg-3">

                   <div className="cmmn_cnt mrg_tp_spc_two rltv">

                     <div className="arrw_two">

                      <svg width="289" height="36" viewBox="0 0 289 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                         <circle cx="18" className="crc_one" cy="18" r="12" fill="#fff"/>
                         <circle cx="18" className="crc_two" cy="18" r="17.5" stroke="#fff"/>
                         <path id="myPath" className="drawLoop" d="M36 18H39.4444M284 18H280.555M46.3333 18H53.2222M60.1111 18H67M73.8889 18H80.7778M87.6667 18H94.5556M101.444 18H108.333M115.222 18H122.111M129 18H135.889M142.778 18H149.667M156.556 18H163.444M170.333 18H177.222M184.111 18H191M197.889 18H204.778M211.667 18H218.555M225.444 18H232.333M239.222 18H246.111M253 18H259.889M266.778 18H273.667" stroke="#fff"/>
                         <circle cx="284" className="crc_three" cy="18" r="5" fill="#fff"/>
                      </svg>

                     </div>

                     

                     {/* <Image src="/assets/img/arrow-one.svg"  alt="Arrow" width={270} height={30}/> */}
                        
                      <p data-aos="fade-left"  data-aos-delay={isMobile ? "0" : "1100"}>Clarion brings knowledge of the Indian market and manufacturing experience, supporting Beauty and Personal Care brands with locally relevant solutions. Together, these strengths address evolving consumer needs and market opportunities.</p>

                  </div>

               </div>

            </div>


         </div>

    </section>

    <section className="counterSection common_spc" >

     <div className="container p-0">

       <div className="row justify-content-center" data-aos="fade-up">

          <div className="col-sm-12 col-md-10 col-lg-8">

              <GsapTitle className="blk_cmmn_tit text-center">
      
              The Strength Behind Every Beauty Solution.

              </GsapTitle>

          </div>

       </div>

       {/* <div className="row justify-content-center" data-aos="fade-up">

         <div className="col-lg-10">

            <div className="posble_img">

            <Image src="/assets/img/possible_img.webp" alt="Arrow" width={1030} height={358}/>

            </div>

         </div>

       </div> */}

       <div className="row align-items-center mt-3">

           <div className="col-sm-12 col-md-3 col-lg-3 p-0">

             <div className="mbl_kdc_cuntr_logo" data-aos="fade-up">

               <Image src="/assets/img/kdc_ctr-logo.svg" width={230} height={51} alt="" />

             </div>

              <div className="kdc_cuntr" data-aos="fade-up">

                <div className="cunt_crf_kd" >

                  <h3>

                      <CountUp end={30} duration={2} enableScrollSpy scrollSpyOnce={false}/> 

                  </h3>

                  <p>Manufacturing Facilities</p>    

                </div>
                <div className="cunt_crf_kd">

                  <h3>

                      <CountUp end={14} duration={2} enableScrollSpy scrollSpyOnce={false}/> 

                  </h3>

                  <p>Countries </p> 

                  
                </div>
                <div className="cunt_crf_kd">

                    <h3>
                  
                    {` > `}<CountUp end={6.5} duration={2} enableScrollSpy scrollSpyOnce={false}/> <small> mn Sq.Ft.</small>

                    </h3>

                    <p>Manufacturing Infrastructure </p> 

                  
                </div>
                <div className="cunt_crf_kd">

                    <h3>
                      
                      <CountUp end={29} duration={2} enableScrollSpy scrollSpyOnce={false}/> 

                  </h3>

                  <p>R&D, Design & Creative facilities </p>

                  
                </div>

              </div>
              

           </div>
            <div className="col-sm-12 col-md-6 col-lg-6 p-0">

                <div className="kdc_clarion_cuntr_img" data-aos="zoom-in">

                  <Image src="/assets/img/kdc-clron_img.svg" className="img_rez" height={747} width={551} alt=""/>

                </div>
              
            </div>
            <div className="col-sm-12 col-md-3 col-lg-3 p-0">

                 <div className="mbl_clarn_cuntr_logo" data-aos="fade-up">

                  <Image src="/assets/img/clrn_ctr-logo.svg" width={230} height={51} alt="" />

                 </div>
              
                  <div className="clarion_cuntr" data-aos="fade-up">

                    <div className="cunt_crf_kd" >

                    <h3>

                      <CountUp end={14} duration={2} enableScrollSpy scrollSpyOnce={false}/> 

                    </h3>

                    <p>Manufacturing Facilities</p>    

                    </div>
                    <div className="cunt_crf_kd">

                    <h3>

                      <CountUp end={235} duration={2} enableScrollSpy scrollSpyOnce={false}/> <small>L + MT</small>

                    </h3>

                    <p>Annual Production Capacity </p> 


                    </div>
                    <div className="cunt_crf_kd">

                    <h3>

                        <CountUp end={1} duration={2} enableScrollSpy scrollSpyOnce={false}/> <small> mn + Sq.Ft.</small>

                    </h3>

                    <p>Manufacturing Infrastructure </p> 


                    </div>
                    <div className="cunt_crf_kd">

                    <h3>
                      
                      <CountUp end={1500} duration={2} enableScrollSpy scrollSpyOnce={false}/> <small>+</small>

                    </h3>

                    <p>SKU’s produced annually </p>


                    </div>

                  </div>
              
            </div>


         {/* <div className="col-6 col-md-6 col-lg-3 p-0" data-aos="fade-up">
          
         <h3>
            
            <CountUp end={65} duration={2} enableScrollSpy scrollSpyOnce={false}/> +

         </h3>

         <p>Combined Years of Expertise</p>      

         </div>

         <div className="col-6 col-md-6 col-lg-3 p-0" data-aos="fade-up" data-aos-delay="100">
          
         <h3>
            
            <CountUp  end={1000} duration={2} enableScrollSpy scrollSpyOnce={false}/> +

         </h3>

         <p>Different Brand  Served</p>      

         </div>

         <div className="col-6 col-md-6 col-lg-3 p-0" data-aos="fade-up" data-aos-delay="200">
          
         <h3>
            
            <CountUp  end={10} duration={2} enableScrollSpy scrollSpyOnce={false}/> +

         </h3>

         <p>Clarion Manufacturing Network</p>      

         </div>

         <div className="col-6 col-md-6 col-lg-3 p-0" data-aos="fade-up" data-aos-delay="300">
          
         <h3>
            
            <CountUp  end={2.5} duration={2} enableScrollSpy scrollSpyOnce={false}/> <small>M+</small>

         </h3>

         <p>Annual Capacity in Tonnes</p>      

         </div> */}
  
       </div>

     </div>
        

    </section>

     <section className="global_thinking common_spc ecru_wht">

     <div className="container p-0">

          <div className="row justify-content-between">

            <div className="col-lg-5 col-xl-5">

              <div>

                    <GsapTitle className="blk_cmmn_tit">
        
                    Global R&D Excellence. Indian Manufacturing Expertise. Innovation Without Boundaries.
 
                   </GsapTitle>


                    <Link href="/infrastructure" className="common_btn"> <span>Know More</span> <Image src="/assets/img/right_arrow_icn.svg" alt="Arrow" width={24} height={24}/></Link>

              </div>

            </div>

            <div className="col-lg-4 d-flex align-items-end">

              <div className="gt_spc_tops pt-5" data-aos="fade-left" data-aos-offset="100">

                <p className="cmmn_txt"> kdc/one Clarion Beauty combines kdc/one’s extensive formulation library across skincare and haircare, world-class R&D capabilities and global innovation expertise with Clarion’s deep understanding of the Indian market and established manufacturing footprint serving leading Indian and multinational brands.<br /><br />
This partnership bridges global innovation with local market needs, enabling the development of differentiated, high-performance formulations tailored to Indian and Asian consumers, while creating a strong platform for beauty innovation and manufacturing excellence in India.
</p>

              </div>

            </div>
        
          </div>

     </div>

    </section>

    <section className="packaging_sliding">

      <div className="container p-0">

          <div className="row justify-content-center">

    <div className="col-sm-12 col-md-10 col-lg-10">

        <GsapTitle className="blk_cmmn_tit text-center">
        
        Beauty Packaging. Combining Aesthetic Appeal, Functionality and Everyday Convenience.

        </GsapTitle>

       

        {/* <div className="two_btns">

            <Link href="#" className="common_btn"> <span>Know More</span> <Image src="/assets/img/right_arrow_icn.svg" alt="Arrow" width={24} height={24}/></Link>

            <Link href="#" className="wht_btn"> <span>Know More</span> <Image src="/assets/img/blu-arr.svg" alt="Arrow" width={24} height={24}/></Link>

        </div> */}

    </div>

          </div>

          <div className="row">

            <div className="col-lg-12">

              <div className="package_sliders">

                <PackageSwiper />

                </div>

            </div>

          </div>

      </div>

    </section>

    <section className="product_categories ecru_wht">

      <div className="row justify-content-center">

          <div className="col-sm-12 col-md-12 col-lg-8 col-xl-7 p-0">

            <div>
              
            <GsapTitle className="text-center blk_cmmn_tit" >
  
  Capabilities That Bring Beauty Packaging to Life. 

</GsapTitle>
            </div>

           

              {/* <h2 className="blk_cmmn_tit text-center"></h2> */}

          </div>

       </div>

       <div className="product_slider">
        
       <Capabilities CapData={capabilitiesData} />

      </div>  

    </section>

    {/* <section className="prtn">

      <div className="container">

        <div className="row justify-content-between">

            <div className="col-md-12 col-lg-5 col-xl-4">

              <div className="">

                <div data-aos="fade-up">

                      <h2 className="wht_cmmn_tit">What Would You Like to Create Next?</h2>

                      <a href="#" className="common_btn"> <span>Discover Our Partnership</span> <Image src="/assets/img/right_arrow_icn.svg" alt="Arrow" width={24} height={24}/></a>

                </div>
 
              </div>

            </div>

            <div className="col-md-12 col-lg-5 col-xl-4">

               <div className="prnt_marquee">

                   <div className="prnt_marquee_crd">

                        <div className="mrque_img">

                            <Image src="/assets/img/develop-img.svg" alt="" width={120} height={120}/>

                        </div>
                        <div className="mrque_cnt">
                          
                            <h4>Develop a New Formula</h4>

                            <p>Turn a product idea into a market-ready formulation through development support shaped around performance, sensorial experience and brand requirements.</p>

                             <Link href="#"> Learn more <Image src="/assets/img/blue-arr.svg" alt="" width={24} height={24}/></Link>

                        </div>

                   </div>

                   <div className="prnt_marquee_crd">

                        <div className="mrque_img">

                            <Image src="/assets/img/manufacture.svg" alt="" width={120} height={120}/>

                        </div>
                        <div className="mrque_cnt">
                          
                            <h4>Manufacture My Formula</h4>

                            <p>Bring an existing formula into production with validation, scale-up and manufacturing support focused on consistency, quality and repeatable performance.</p>

                            <Link href="#"> Learn more <Image src="/assets/img/blue-arr.svg" alt="" width={24} height={24}/></Link>

                        </div>

                    </div>

                    <div className="prnt_marquee_crd">

                        <div className="mrque_img">

                            <Image src="/assets/img/develop-img.svg" alt="" width={120} height={120}/>

                        </div>
                        <div className="mrque_cnt">
                          
                            <h4>Develop a New Formula</h4>

                            <p>Turn a product idea into a market-ready formulation through development support shaped around performance, sensorial experience and brand requirements.</p>

                             <Link href="#"> Learn more <Image src="/assets/img/blue-arr.svg" alt="" width={24} height={24}/></Link>

                        </div>

                    </div>

                     <div className="prnt_marquee_crd">

                          <div className="mrque_img">

                              <Image src="/assets/img/manufacture.svg" alt="" width={120} height={120}/>

                          </div>
                          <div className="mrque_cnt">
                            
                              <h4>Manufacture My Formula</h4>

                              <p>Bring an existing formula into production with validation, scale-up and manufacturing support focused on consistency, quality and repeatable performance.</p>

                              <Link href="#"> Learn more <Image src="/assets/img/blue-arr.svg" alt="" width={24} height={24}/></Link>

                          </div>

                     </div>

                     <div className="prnt_marquee_crd">

                        <div className="mrque_img">

                            <Image src="/assets/img/develop-img.svg" alt="" width={120} height={120}/>

                        </div>
                        <div className="mrque_cnt">
                          
                            <h4>Develop a New Formula</h4>

                            <p>Turn a product idea into a market-ready formulation through development support shaped around performance, sensorial experience and brand requirements.</p>

                             <Link href="#"> Learn more <Image src="/assets/img/blue-arr.svg" alt="" width={24} height={24}/></Link>

                        </div>

                    </div>
                    

               </div>

            </div>

        </div>


      </div>

    </section> */}

   

    <section className="product_categories">

      <div className="container p-0">

          <div className="row justify-content-center">

              <div className="col-sm-12 col-md-10 col-lg-8 p-0">

              <GsapTitle className="blk_cmmn_tit text-center">
        
              Beauty Across Categories, Made With Purpose.

              </GsapTitle>

              </div>

          </div> 


          <div className="container p-0">

             <div className="row justify-content-center">

                 <div className="col-lg-8">

                 <div className="product_slider common_sliders_prd">

                  <CommonSwiper slides={ProductSlides} />

                  </div>  

                 </div>

             </div>

          </div>

          

      </div>

      

    </section>

    

    <section className="manufacturing_section">

         <div className="container p-0">

            <div className="row justify-content-between"> 

               <div className="col-sm-12 order-2 order-md-2">

                 <div className="manufacturing_mbl_vw" data-aos="fade-up">
   
                    <Image src="/assets/img/mnf-bnr.webp" className="img_rez" width={1000} height={510} alt="" />

                 </div>

               </div>

               <div className="col-md-10 col-lg-8 col-xl-5 order-1 order-md-2">

                 <div data-aos="fade-up">

                 <h2 className="wht_cmmn_tit">
        
                 Where Global Expertise Meets Manufacturing Excellence

                  </h2>
  
                       

                        <p className="wht_txt width_cstom_gl">
                          
                        kdc/one brings global expertise in beauty packaging design, development and engineering through HCT, offering innovative, aesthetically appealing and high-performance packaging solutions.<br /><br />
                        Clarion complements these strengths with decades of manufacturing expertise and established blending, filling and packaging capabilities, serving leading Indian and multinational brands.<br /><br />
                        Together, these capabilities create an integrated platform for beauty innovation and scalable manufacturing. The upcoming Gujarat facility will further strengthen this offering, focusing on premium beauty and personal care packaging with advanced decoration and finishing capabilities.

                          
                        </p>    

                        <Link href="/innovation" className="common_btn"> <span>Know More</span> <Image src="/assets/img/right_arrow_icn.svg" alt="Arrow" width={24} height={24}/></Link>

                  </div>

               </div>

            </div>


         </div>

    </section>

    <section className="global_thiking common_spc">
 
       <div className="container p-0">

          <div className="row justify-content-center">

              <div className="col-lg-7">

              <GsapTitle className="blk_cmmn_tit text-center">
        
              The kdc/one Clarion Beauty Advantage

              </GsapTitle>

                 

                 {/* <div className="d-flex justify-content-center">

                 <Link href="#" className="common_btn"> <span>Why Partner With Us</span> <Image src="/assets/img/right_arrow_icn.svg" alt="Arrow" width={24} height={24}/></Link>

                 </div> */}

              </div>

          </div>

          <div className="row  justify-content-between align-items-end">

            <div className="col-lg-12 col-xl-3" data-aos="fade-right" data-aos-delay="0">

                <div className="mbl_vw">

                    <div className="d-flex gap-4 mbl_revr tps_spc">

                      <div className="glb_crd_cnt">

                          <h4>Global Expertise. <br />Local Relevance.</h4>

                          <p>Access world-class beauty innovation, formulation expertise and extensive category knowledge, tailored to the evolving needs of Indian and Asian beauty markets.</p>

                      </div>
                      <div className="glb_crd_img">

                        <Image src="/assets/img/dot.svg" alt="Arrow" width={24} height={24}/>

                      </div>

                    </div>

                    <div className="d-flex gap-4 mbl_revr tps_spc">

                    <div className="glb_crd_cnt">

                        <h4>Greater Responsiveness.</h4>

                        <p>Combining deep market insights with an established manufacturing presence in India to enable closer collaboration, greater flexibility and responsive execution.</p>

                    </div>
                    <div className="glb_crd_img">

                      <Image src="/assets/img/dot.svg" alt="Arrow" width={24} height={24}/>

                    </div>

                    </div>

                </div>

                 
               
            </div>

            <div className="col-lg-12 col-xl-5 order-2 order-sm-2" data-aos="fade-up">
              
              <div className="cnt_img">

               <Image src="/assets/img/ell-img-nw.webp" alt="Arrow" width={670} height={583}/>    

              </div>

            </div>

            <div className="col-lg-12 col-xl-3 order-1 order-sm-3" data-aos="fade-left" data-aos-delay="0">

              <div className="mbl_vw">


                  <div className="d-flex flex-row-reverse gap-4 tps_spc">

                        <div className="glb_crd_cnt">

                            <h4>Complementary Strengths. Expanding Possibilities.</h4>

                            <p>Combining global expertise in formulation development and packaging innovation with established Indian manufacturing capabilities, laying the foundation for a progressively integrated beauty solutions platform.</p>

                        </div>
                        <div className="glb_crd_img">

                          <Image src="/assets/img/dot.svg" alt="Arrow" width={24} height={24}/>
                        
                        </div>

                   </div>

                  <div className="d-flex flex-row-reverse gap-4 tps_spc">

                  <div className="glb_crd_cnt">

                      <h4>Quality and Consistency at Scale.</h4>

                      <p>Built on global quality standards, proven manufacturing expertise and process excellence to support consistent product quality as brands and volumes grow.</p>

                  </div>
                  <div className="glb_crd_img">

                    <Image src="/assets/img/dot.svg" alt="Arrow" width={24} height={24}/>
                  
                  </div>

                  </div>

              </div>

            </div>

          </div>

       </div>

    </section>

    {/* <section className="insights_section common_spc ecru_wht">
   
      <div className="container p-0">

          <div className="row justify-content-center" data-aos="fade-up">

                  <div className="col-sm-12 col-md-12 col-lg-7">

                    <h2 className="blk_cmmn_tit text-center">Stories, Insights and Work Behind Better Products.</h2>

                  </div>

          </div>

          <div className="row">

           <Insights datas={Blogdata} />

          </div>

      </div>

    </section> */}

    {/* <section className="faq common_spc">
 
        <div className="container">

          <div className="row justify-content-center" data-aos="fade-up">

              <div className="col-sm-12 col-md-12 col-lg-12">

                <h2 className="blk_cmmn_tit text-center">Frequently asked questions</h2>

              </div>

              <div className="col-xl-8 p-0 mt-3">

                  <div className="faq_tabs">

                    
                      <ul className="nav nav-tabs" id="myTab" role="tablist">

                        <li className="nav-item" role="presentation">

                          <button className="nav-link active" id="clarion-tab" data-bs-toggle="tab" data-bs-target="#Clarion" type="button" role="tab">
                            kdc/one Clarion
                          </button>

                        </li>

                        <li className="nav-item" role="presentation">

                          <button className="nav-link" id="formula-tab" data-bs-toggle="tab" data-bs-target="#Formula" type="button" role="tab">
                            Formula
                          </button>

                        </li>

                        <li className="nav-item" role="presentation">

                          <button className="nav-link" id="specifications-tab" data-bs-toggle="tab" data-bs-target="#Specifications" type="button" role="tab">
                          Specifications
                          </button>

                        </li>

                        <li className="nav-item" role="presentation">

                          <button className="nav-link" id="location-tab" data-bs-toggle="tab" data-bs-target="#Location" type="button" role="tab">
                          Location
                          </button>

                        </li>

                      </ul>

                      
                      <div className="tab-content mt-3">

                        <div className="tab-pane fade show active" id="Clarion" role="tabpanel">
                          
                              <div className="accordion" id="myAccordion">

                                    
                                    <div className="accordion-item">

                                      <h2 className="accordion-header" id="headingOne">

                                        <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod?  
                                        </button>

                                      </h2>

                                      <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#myAccordion">

                                        <div className="accordion-body">
                                          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat
                                        </div>

                                      </div>

                                    </div>

                                    
                                    <div className="accordion-item">

                                      <h2 className="accordion-header" id="headingTwo">

                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                          Ut labore et dolore magna aliqua. Ut enim?
                                        </button>

                                      </h2>

                                      <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#myAccordion">

                                        <div className="accordion-body">
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat
                                        </div>

                                      </div>

                                    </div>

                                    
                                    <div className="accordion-item">

                                      <h2 className="accordion-header" id="headingThree">

                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                        Quis nostrud exercitation ullamco laboris nisi ut aliquip ex?
                                        </button>

                                      </h2>

                                      <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#myAccordion">

                                        <div className="accordion-body">
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat
                                        </div>

                                      </div>

                                    </div>

                              </div>

                        </div>

                        <div className="tab-pane fade" id="Formula" role="tabpanel">

                          <h3>Formula</h3>
                  
                        </div>

                        <div className="tab-pane fade" id="Specifications" role="tabpanel">

                          <h3>Specifications</h3>
                         
                        </div>

                        <div className="tab-pane fade" id="Location" role="tabpanel">

                          <h3>Location</h3>
                          
                        </div>

                      </div>

                  </div>

              </div>

          </div>

          

        </div>

    </section> */}

  
</>
    
    
  );
}
