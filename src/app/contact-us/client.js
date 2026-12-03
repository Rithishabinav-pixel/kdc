"use client";

import styles from "./contactus.module.css";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PhoneInputTag from "../components/PhoneInputTag";
import { useForm } from "react-hook-form";

export default function products(){

    const {
      register,control,
      handleSubmit,
      formState: { errors },
      reset,
    } = useForm()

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
                    name: data.firstName,
                    designation: data.designation,
                    email: data.email,
                    phone: data.number,
                    service: data.service,
                    location: data.location,
                    message: data.msng,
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



    return(

        <>
   
        <section className={`common_spc ${styles.cont_hro}`}>

            <div className="container"> 

                <div className="row justify-content-between">

                    <div className="col-md-12 col-lg-6 col-xl-6" data-aos="fade-right">
                        
                        
                        <h2 className="blk_cmmn_tit">Let’s Bring Your Beauty Vision To Life </h2>

                         <p>Whether you’re developing a new beauty product or refining an existing range, we bring formulation, packaging and manufacturing expertise to help move your project forward.<br /> <br />
Share your requirements with us, and our team will connect with you to explore the right solutions for your brand.</p>


                            <div className={styles.social_info}>

                                 <h3>Contact Info</h3>

                               <div className={styles.addr_txt}>

                                    <Image src="/assets/img/call.svg" alt="" width={24} height={24} />  

                                    <Link href="tel:912269360666">+91-22-6936 0666</Link>

                               </div>

                               <div className={styles.addr_txt}>

                                    <Image src="/assets/img/sms.svg" alt="" width={24} height={24} />  

                                    <Link href="mailto:marketing@kdconeclarion.com">marketing@kdconeclarion.com</Link>

                               </div> 

                               <div className={styles.addr_txt}>

                                    <Image src="/assets/img/location.svg" alt="" width={24} height={24} />  

                                    <p>801, Filix Condominium,<br />L B S Marg, Bhandup (West),<br /> Mumbai - 400 078</p>

                               </div>

                               <div className={styles.social_icn}>

                                  <ul>

                                    {/* <li><Image src="/assets/img/facebook-i.svg" width={20} height={20} alt="" /></li>
                                    <li><Image src="/assets/img/twitter-i.svg" width={14} height={12} alt=""  /></li> */}
                                    <li><Link href="https://www.instagram.com/kdc.one" target="_blank"><Image src="/assets/img/instagram-icon-i.svg" width={18} height={18} alt=""  /></Link></li>
                                    <li><Link href="https://www.linkedin.com/company/kdc-corporate" target="_blank"><Image src="/assets/img/Linked-in-i.svg" width={18} height={18} alt=""  /></Link></li>

                                  </ul>

                               </div>

                            </div>

                    </div>
                    <div className="col-md-12 col-lg-5 col-xl-5" data-aos="fade-left">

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