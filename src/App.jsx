import { useState } from 'react'
import './App.css'
import Hotwheels1 from './assets/hotwheels1.jpg'
import Hotwheels2 from './assets/hotwheels2.jpg'
import Hotwheels3 from './assets/hotwheels3.jpg'
import LogoPuma from './assets/logo-puma-branco.png'
import LogoInsta from './assets/instagram.svg'
import LogoDiscord from './assets/discord.svg'
import LogoWhats from './assets/whatsapp.svg'
import Slider1 from './assets/slider1.jpg'
import Slider2 from './assets/slider2.jpg'
import Slider3 from './assets/slider3.jpg'
import Slider4 from './assets/slider4.jpg'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'
import 'swiper/css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
          {/* Aqui fica o SLIDER */}  
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={Slider1} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider2} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider3} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider4} alt="" />
            </SwiperSlide>
          </Swiper>
        </header>
        <section className="produtos">
          
          {/* Card 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Hotwheels1} alt="" className="img-card"/>
              <h2>Teclado Mecânico Gamer Logitech G PRO</h2>
              <p className="desc">Inspirado no design tenkeyless profissional - Switches mecânicos GX Blue Clicky - Iluminação RGB LIGHTSYNC - Perfil integrado para armazenamento de iluminação.</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ☆</span> (879)</p>
              <p className="preco">R$ 50,00</p>
              <p className="off">- 5%</p>
            </div>
          </a>

          {/* Card 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Hotwheels2} alt="" className="img-card"/>
              <h2>Mouse Gamer Sem Fio Logitech G Pro X</h2>
              <p className="desc">Tecnologia e Precisão: Sensor HERO 2 oferece rastreamento de alta precisão, com DPI ajustável de 100 a 44.000 para se adequar ao seu estilo de jogo.</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ☆</span> (435)</p>
              <p className="preco">R$ 799,99</p>
              <p className="off">- 15%</p>
            </div>
          </a>

          {/* Card 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Hotwheels3} alt="" className="img-card"/>
              <h2>Monitor Gamer Samsung Odyssey OLED G6 27” QHD</h2>
              <p className="desc">Qualidade de imagem OLED
Samsung OLED Safeguard+ para proteger sua tela
Tempo de resposta de 0,03 ms (GtG) & Taxa de atualização de 360 Hz</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ★ </span> (194)</p>
              <p className="preco">R$ 6500,00</p>
              <p className="off">- 7%</p>
            </div>
          </a>

        </section>
        <section className="destaque">

          <iframe src="https://www.youtube.com/embed/2Q1W7Srji0Q?Aautoplay=1&mute=1&controls=0&loop=1&playlist=2Q1W7Srji0Q&Amodestbranding=1&showinfo=0" frameborder="0" allow="autoplay; fullscreen"></iframe>

        </section>

        <footer>

          <img src={LogoPuma} alt="" className="logo-footer" />

          <div className="social-footer">
            <div className="icon-social">
              <a href="https://www.instagram.com/pumabrasil/" target="_blank">
                <img src={LogoInsta} alt="" className="instagram" />
              </a>
            </div>
            <div className="icon-social">
              <a href="https://discord.com/invite/puma" target="_blank">
                <img src={LogoDiscord} alt="" className="discord" />
              </a>
            </div>
            <div className="icon-social">
              <a href="https://web.whatsapp.com/" target="_blank">
                <img src={LogoWhats} alt="" className="whatsapp" />
              </a>
            </div>
          </div>

          <p className="txt-footer">
            KABUM LTDA CNPJ 11.432.344/3023-00 Inscrição Estadual 678.565.264.119 Endereço: Rua Amarena 44 - Faria Lima, SAO PAULO - SP CEP: 434715864.
          </p>

        </footer>
      </main>
    </>
  )
}

export default App
