"use client";


import Link from "next/link";
import styles from "./products.module.css";
import Image from "next/image";
import { useEffect, useRef, useState, useLayoutEffect  } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from "gsap/SplitText";
import GsapTitle from "../components/GsapTitle";
import PhoneInputTag from "../components/PhoneInputTag";
import PackageSwiper from "../components/PackageSwiper";
import { useForm } from "react-hook-form";


gsap.registerPlugin(ScrollTrigger, SplitText);
 
export default function products(){

  const [skinactiveIndex, setSkinActiveIndex] = useState(0);
  const [hairactiveIndex, setHairActiveIndex] = useState(0);

  const SkincareDate = [
    { title: "Cleansers & Face Washes", content: "Gentle and effective cleansing solutions across gels, creams, foams and specialised formats." },
    { title: "Moisturisers & Hydration", content: "Lightweight gels, nourishing creams and advanced hydration formulations." },
    { title: "Serums & Targeted Treatments", content: "Innovative formulations addressing hydration, radiance, skin barrier support and visible signs of ageing." },
    { title: "Sun Care", content:"Sun protection concepts combining performance, comfortable textures and suitability for different climates."},
    { title: "Body Care", content:"Lotions, creams and specialised body care solutions balancing functionality and sensorial appeal."},
    { title: "Premium & Specialised Skincare", content:"Differentiated textures, advanced ingredient technologies and emerging global skincare innovations."}
    
  ];
  const HaircareData = [
    { title: "Shampoos & Cleansers", content: "Formulations spanning everyday cleansing, scalp care, moisturising and specialised haircare needs." },
    { title: "Conditioners & Hair Masks", content: "Solutions designed for nourishment, smoothness, manageability and hair repair." },
    { title: "Hair Serums & Leave-in Treatments", content: "Lightweight formulations focused on frizz control, shine, protection and improved hair feel." },
    { title: "Scalp Care & Targeted Solutions", content:"Innovative concepts addressing scalp hydration, comfort and evolving scalp care needs."},
    { title: "Hair Nourishing Treatments", content:"Traditional and contemporary formulations combining conditioning benefits with modern sensory preferences."},
    { title: "Premium & Specialised Haircare", content:"Advanced formulation concepts for differentiated haircare experiences and emerging consumer trends."}
    
  ];

  // const sectionRef  = useRef(null);

  useGSAP(() => {

    // if (!careTitle.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1200px)", () => {

      gsap.utils.toArray(".panel").forEach((panel) => {
        gsap.timeline(
          {
            scrollTrigger: {
              trigger: panel,
              start: "top 100px",
              end: "top 50px",
              endTrigger:gsap.utils.toArray(".panel")[1],
              scrub: true,
              // markers: true,
              pin: true,
              pinSpacing:false,
              anticipatePin: true,
            }
          }
        );
      });

      // gsap.timeline(
      //   {
      //     scrollTrigger: {
      //       trigger: sectionRef.current,
      //       start: "top top",
      //       end: "+=200%",
      //       scrub: true,
      //       markers: true,
      //       pin: true,
      //       pinSpacing:false,
      //       anticipatePin: true,
      //     }
      //   }
      // );

    })

    return () => mm.revert();
    
  });


    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            const res = await fetch("/api/send-mail", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: data.name,
                    designation: data.designation,
                    email: data.email,
                    phone: data.mobile,
                    service: data.service,
                    location: data.location,
                    message: data.message,
                }),
            });

            const result = await res.json();

            if (result.success) {
                setSubmitStatus({ ok: true, text: "Thank you! Your enquiry has been sent successfully." });
                reset();
            } else {
                setSubmitStatus({ ok: false, text: "Something went wrong. Please try again." });
            }
        } catch (error) {
            setSubmitStatus({ ok: false, text: "Something went wrong. Please try again." });
        } finally {
            setIsSubmitting(false);
        }
    };


    return (

        <> 
     
         <section className={styles.prdt_hro}>

             <div className="container">

                   <div className="row align-items-center">

                       <div className="col-sm-12 col-lg-5 col-xl-5 col-xxl-4" data-aos="fade-right">

                         <h1 className="bnr_titl">Formulation. Packaging. Beauty. Connected.</h1>

                         <p>We bring together advanced formulation expertise, innovative packaging solutions and market insights to create distinctive, high-quality beauty and personal care products for brands across India and global markets.</p>

                         <Link href="/contact-us" className="common_btn"> <span>Contact Us</span> <Image src="/assets/img/right_arrow_icn.svg" alt="Logo" width={24} height={24} /></Link>
                      
                       </div>

                       {/* <div className="col-12 col-lg-7 col-xl-7 col-xxl-8 d-flex justify-content-center">

                            <div className={styles.prdt_hro_crd}>

                                <Image src="/assets/img/green-skincare-img.webp" width={248} height={305} alt="" />

                                <Link href="#"> <span>Hair Care</span> <Image src="/assets/img/blu-arr.svg" alt="Logo" width={24} height={24} /></Link>

                            </div>

                       </div> */}

                       <div className="col-12 p-0">
                        
                       <div className={styles.prdt_mb_img}>

<Image src="/assets/img/product_bnr-mb.webp" width={884} height={540} alt="" />

</div>

                       </div>

                   </div>

             </div>

             
            


         </section>

          <section className={`common_spc ${styles.mnft}`}>
     
            <div className="container p-0">

                <div className="row flex-row-reverse justify-content-between align-items-center p-0">

                     <div className="col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xxl-5 order-2 order-md-2">

                        <div className={styles.mnft_img} data-aos="fade-right">

                            <Image src="/assets/img/hair-skin-formation-img.webp" alt="" className="img_rez mb-3" width={747} height={498} />

                        </div>

                     </div>
                     <div className="col-sm-12 col-md-12 col-lg-6 col-xl-6 col-xxl-6 order-1 order-md-1">

                        <div className={styles.mnft_cnt}>

                        <GsapTitle className="blk_cmmn_tit">
            
            Skincare & Haircare Formulations. Inspired by Global Innovation.


             </GsapTitle>

                          <h4 className={styles.sub_cnt_titl} data-aos="fade-up">World-Class Formulation Expertise.<br /> Tailored to Your Market.</h4>

                            <p data-aos="fade-up">
                            Explore new possibilities in skincare and haircare through kdc/one's global R&D expertise, extensive formulation library and deep understanding of evolving beauty trends.<br /> <br />
Combining international innovation with Clarion's Indian market insights, we bring advanced formulation concepts, high-performance ingredients and sensorial excellence closer to Indian and Asian beauty brands.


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

          <section className="product_categories ecru_wht beauty_categories">

            <div className="container">

              <div className="row justify-content-center">

                <div className="col-sm-12 col-md-12 col-lg-8 col-xl-7 p-0">

                  <GsapTitle className="text-center blk_cmmn_tit">

                  Innovation Across Beauty Categories

                  </GsapTitle>

                  {/* <div className={styles.sub_cnt}>

                    <h3 className="text-center">Prestigious Skincare Formulations</h3>

                    <p className="text-center width_cstom_gl">Discover a diverse range of skincare formulation possibilities designed to address evolving consumer preferences, skin concerns and product experiences.</p>


                  </div> */}

                </div>

              </div>

            </div>

            <div  className="container">
    
                <div className="row justify-content-center">

                    <div className="col-sm-12 col-md-12 col-xl-11 col-xxl-10 p-0">

                      <div className="panel">

                           <div className={`${styles.formulation_dsgn} `}>

                          <div className={styles.formulation_cnt}>

                            <h3>Prestige Skincare Formulations</h3>

                            <p>Discover a diverse range of skincare formulation possibilities designed to address evolving consumer preferences, skin concerns and product experiences.</p>

                            <div className={styles.formulation_accrd}>

                                <div className="accordion" id="SkinCare">

                                  <div className="accordion">

                                    {SkincareDate.map((item, index) => (
                                      <div className={`accordion-item ${styles.accrd_itms}`} key={index}>

                                        <h2 className="accordion-header">
                                          <button
                                            className={`accordion-button ${
                                              skinactiveIndex === index ? "" : "collapsed"
                                            } ${styles.accrd_btn}`}
                                            type="button"
                                            onMouseEnter={() => setSkinActiveIndex(index)}
                                            >
                                            {item.title}
                                          </button>
                                        </h2>

                                        <div
                                          className={`accordion-collapse collapse ${
                                            skinactiveIndex === index ? "show" : ""
                                          }`}
                                        >
                                          <div className={`accordion-body ${styles.accrd_bdy}`}>
                                            <p>{item.content}</p>
                                          </div>
                                        </div>

                                      </div>
                                    ))}
                                  </div>

                                </div>

                            </div>

                          </div>
                          <div className={styles.formulation_img}>

                            <Image src="/assets/img/skincare_formula_img.webp" width={888} height={1000} alt="Prestigious Skincare Formulations" className="img_rez" />

                          </div>

                          </div>
                        
                      </div>


                      <div className="panel">

                           <div className={`${styles.formulation_dsgn}  ${styles.hairCareDes}`}>

                              <div className={styles.formulation_cnt}>

                                <h3>Prestige Haircare Formulations</h3>

                                <p>Explore innovative haircare solutions combining cleansing performance, conditioning benefits, advanced ingredients and enhanced sensory experiences.</p>

                                <div className={styles.formulation_accrd}>

                                    <div className="accordion" id="HairCare">


                                    <div className="accordion">

                                        {HaircareData.map((item, index) => (
                                          <div className={`accordion-item ${styles.accrd_itms}`} key={index}>

                                            <h2 className="accordion-header">
                                              <button
                                                className={`accordion-button ${
                                                  hairactiveIndex === index ? "" : "collapsed"
                                                } ${styles.accrd_btn}`}
                                                type="button"
                                                onMouseEnter={() => setHairActiveIndex(index)}
                                              >
                                                {item.title}
                                              </button>
                                            </h2>

                                            <div
                                              className={`accordion-collapse collapse ${
                                                hairactiveIndex === index ? "show" : ""
                                              }`}
                                            >
                                              <div className={`accordion-body ${styles.accrd_bdy}`}>
                                                <p>{item.content}</p>
                                              </div>
                                            </div>

                                          </div>
                                        ))}
                                        </div>

                                    </div>

                                </div>

                              </div>
                              <div className={styles.formulation_img}>

                                <Image src="/assets/img/haircare_formula_img.webp" width={888} height={1000} alt="Prestigious Skincare Formulations" className="img_rez" />

                              </div>

                          </div>

                      </div>   

                    </div>

                </div>

            </div>

          </section>

          <section className={`common_spc d-flex align-items-center ${styles.prd_cta_dsgn}`}>
   
              <div className="container">

                  <div className="row justify-content-end">

                    <div className="col-md-12 col-xl-5 p-0">

                      <div className={styles.prd_dsgn_cnt} data-aos="fade-left">

                        <h2 className="wht_cmmn_tit">Innovation That Reflects Your Brand.</h2>
                        
                         <p className="wht_txt">
                          Whether exploring an established formulation, adapting a global concept or developing a distinctive product proposition, our combined expertise provides a strong foundation for beauty innovation.<br /><br />
                          Our focus is on formulation possibilities that bring together product performance, appealing textures, consumer convenience and market relevance.</p>

                      </div>

                    </div> 

                    <div className="col-sm-12 p-0">

                      <div className={styles.prd_dsgn_mb_img} data-aos="fade-up">

                        <Image src="/assets/img/prd_cta-bnr-mb.webp" width={1710} height={1000} alt="" className="img_rez" />

                      </div>
                      
                    </div>  

                  </div>

              </div>

          </section>

        
          {/* <section className={`common_spc ${styles.cmn_section}`}>

          <div className="container p-0">

              <div className="row align-items-center justify-content-between">
 
                  <div className="col-sm-12 col-md-12 col-lg-6 col-xxl-6" data-aos="fade-right">

                    <GsapTitle className="blk_cmmn_tit">
            
                    Innovation That Reflects Your Brand.

                    </GsapTitle>

                     

                      <p>
                      Whether exploring an established formulation, adapting a global concept or developing a distinctive product proposition, our combined expertise provides a strong foundation for beauty innovation.<br /><br />
Our focus is on formulation possibilities that bring together product performance, appealing textures, consumer convenience and market relevance.
</p>

                  </div>
                  <div className="col-sm-12 col-md-12 col-lg-6 col-xxl-5">

                    <div className={styles.slr_img} data-aos="fade-up">

                       <Image src="/assets/img/innovation-img-p.webp" alt="" className="img_rez" width={620} height={620} />

                    </div>

                  </div>

              </div>

          </div>

          </section> */}

          <section className={`common_spc pb-0 ${styles.cta_crd}`} data-aos="zoom-in">

            <div className="container p-0">

               <div className="row justify-content-center align-items-center">
  
                  <div className="col-xl-9">

                     <div className={styles.call_action}>

                       <div className={styles.call_action_cnt}>

                       <h3>Let's Explore Your Next Beauty Innovation.</h3>

                        <p>Connect with our team to discover skincare and haircare formulation possibilities and explore solutions aligned with your brand's vision.</p>

                        <Link href="/contact-us" className="wht_btn"> <span>Contact Us</span> <Image src="/assets/img/blu-arr.svg" alt="Logo" width={24} height={24}/></Link>


                       </div>

 
                         
                     </div>

                  </div>

               </div>

            </div>

          </section>

          <section className="packaging_sliding pb-0" data-aos="fade-up">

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

         {/* <section className={`common_spc ${styles.prdt_care}`}>

            <div className="container p-0">

                <div className="row">

                  <div className="col-xl-12">

                     <h2 ref={careTitle} className="blk_cmmn_tit">Precision-moulded and decorated packaging components, produced in India.</h2>

                  </div>

                </div>

                <div className="row mt-3">

                

                  <div className="col-xl-6" data-aos="fade-up" data-aos-delay="100">

                    <div className={styles.care_crd}>

                         <div className={styles.care_crd_cnt}>

                              <h3>Skincare</h3>
                              <p>Packaging designed to protect formulations, support product performance and elevate the consumer experience. From jars and droppers to pumps and bottles, each format is developed with functionality, compatibility and premium presentation in mind.</p>

                         </div>
                         <div className={styles.care_crd_img}>

                                <Image src="/assets/img/skin-care-img.webp" alt="" width={398} height={544}/>

                         </div>

                    </div>

                  </div>

                  <div className="col-xl-6" data-aos="fade-up" data-aos-delay="300">

                    <div className={`${styles.top_cc_spc} ${styles.care_crd}`}>

                         <div className={styles.care_crd_cnt}>

                              <h3>Hair Care</h3>
                              <p>Packaging designed for everyday performance across shampoos, conditioners, treatments and serums. Practical dispensing formats, durable decoration and brand-led finishes help create products that are easy to use, consistent and visually distinctive.</p>

                         </div>
                         <div className={styles.care_crd_img}>

                                <Image src="/assets/img/hair-care-img.webp" alt="" width={423} height={373}/>

                         </div>

                    </div>

                  </div>

                </div>

                <div className="row justifu-content-center">

                      <div className="col-xl-12">

                          <h2 className={styles.pac_for_txt} data-aos="fade-up">Formulation & Packaging</h2>

                      </div>

                </div> 
 
            </div>

         </section>  */}

          <section className={`common_spc ${styles.get_in_touch}`}>

            <div className="container p-0">

               <div className="row justify-content-between">

                  <div className="col-xl-6">
                    
                  <GsapTitle className="blk_cmmn_tit">
            
                  Let’s Create What’s Next in Beauty

                 </GsapTitle> 


                      <p data-aos="fade-right">Whether you are developing a new beauty product or exploring premium packaging, our team is ready to start the conversation.</p>

                  </div>
                  <div className="col-xl-5" data-aos="fade-left">

                      <div className="form_crd">

                            <h3 className="frm_titl">Tell Us About Yourself</h3>
                          
                            <form onSubmit={handleSubmit(onSubmit)}>

                              <div className={styles.form_tag}>

                                <input type="text" {...register("firstName", {
                                    required: "Full Name is Required",
                                  })} placeholder="Full Name"/>

                                <p>{errors.firstName?.message}</p>

                              </div>
                              <div className={styles.form_tag}>

                                <input type="text" {...register("designation", {
                                    required: "Designation was Required",
                                  })} placeholder="Designation"/>

                                <p>{errors.designation?.message}</p>

                              </div>
                              <div className={styles.form_tag}>

                                <input type="text" {...register("email", {
                                    required: "Email Address is Required",
                                    pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
                                  })} placeholder="Email Address"/>

                                <p>{errors.email?.message}</p>

                              </div>
                              <div className={styles.form_tag}>

                                <PhoneInputTag
    name="number"
    control={control}
    rules={{
        required: "Number is Required",
        minLength: {
            value: 10,
            message: "Minimum length is 10"
        }
    }}
/>
                                <p>{errors.number?.message}</p>

                              </div>
                              <div className={styles.form_tag}>
                                 <select {...register("service", { required: "Service Required" })}>
    <option value="">--Service Required--</option>
    <option value="Formulation">Formulation</option>
    <option value="Packaging">Packaging</option>
</select>
<p>{errors.service?.message}</p>
                                <p>{errors.role?.message}</p>
                              </div>

                              <div className={styles.form_tag}>

                                <input type="text" {...register("location", {
                                    required: "Location Required",
                                  })} placeholder="Location"/>

                                <p>{errors.location?.message}</p>

                              </div>

                              <div className={styles.form_tag}>

                              <textarea
    {...register("msng")}
    placeholder="Tell us about your project"
/> 

                              </div>


                              

                              {/* <input type="text" name="designation" value={formData.designation} onChange={handleChange} placeholder="Designation" />

                              <input type="text" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" /> 
                              

                              <PhoneInputTag name="number" value={formData.number} onChange={handleChange} >
                                
                              </PhoneInputTag>
                              

                              

                              <select name="service" onChange={handleChange} >
                                    
                                    <option>Service Required</option>
                                    <option value="Formulation">Formulation</option>
                                    <option value="Packaging">Packaging</option>

                                </select>

                              <input name="location" value={formData.location} onChange={handleChange} type="text" placeholder="Location" />

                              <textarea name="msng" value={formData.msng} onChange={handleChange} placeholder="Tell us about your project" /> */}

                                <div className="input_tag">

                                    <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Submit"} <Image src="/assets/img/right_arrow_icn.svg" alt="" width={24} height={24}/></button>

                                </div>

                            </form>

                      </div>

                      {submitStatus && <p style={{ color: submitStatus.ok ? "green" : "red", marginTop: "10px" }}>{submitStatus.text}</p>}

                  </div>

               </div>

            </div>

          </section>
        
        </>

    )

}


