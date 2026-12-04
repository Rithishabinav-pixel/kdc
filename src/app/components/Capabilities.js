"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Image from "next/image";

export default function Capabilities({CapData}) {

    return (

        <Swiper
        modules={[Autoplay, Navigation]} 
        spaceBetween={20}
        loop={false}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        autoHeight={false}
        pagination={{
          clickable: true,
        }}
        speed={1000}
        navigation={true}
        breakpoints={{
          650: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 2,
          },
          1200: {
            slidesPerView: 3,
          },
          1650: {
            slidesPerView: 3,
          },
          1800: {
            slidesPerView: 4,
          },
          2100: {
            slidesPerView: 4,
          },
          2800: {
            slidesPerView: 5,
          },
          3000: {
            slidesPerView: 6,
          },
        }}
      >

        <>
        
        {CapData.map((datas) => (

           <SwiperSlide key={datas.id}>

            <div className="cpb_crd">

              <div className="cpd_img">

              <Image src={datas.img} width={700} height={746} alt="" />


              </div>

               
                <div className="cpb_crd_cnt">

                    <h3>{datas.title}</h3>

                    <p>{datas.description}</p>

                </div>

            </div>


           </SwiperSlide> 
    

        ))}
        
        </>

    </Swiper>    

    );

}