import { ArrowRight, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './Hero.scss';

const Hero = () => {
const { t } = useTranslation();

return (
  <section className='hero'>
    <div className='hero-container'>

    {/* Hero content */}
    <div className='hero-content'>

      <div className='hero-badge'>
        <Sparkles size={15} />
        <span>YOUR GAMING DESTINATION</span>
      </div>
      <h1>{t('heroTitle')}</h1>
      <p>{t('heroDescription')}</p>
      <a href='#games' className='hero-button'>
        {t('exploreDeals')}
        <ArrowRight size={18} />
      </a>

      <div className='hero-highlights'>
        <div>
          <strong>1000+</strong>
          <span>Games</span>
        </div>
        <div>
          <strong>Great</strong>
          <span>Deals</span>
        </div>
        <div>
          <strong>24/7</strong>
          <span>Support</span>
        </div>
      </div>

    </div>
    {/* Hero video */}
    <div className='hero-media'>
      {/* <video
        className='hero-video'
        autoPlay
        muted
        loop
        playsInline
        preload='metadata'
        poster='https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200'
      >
        <source src='/assets/hero-video.mp4' type='video/mp4' />
      </video> */}
      
      <iframe
        className='hero-video'
        src='https://www.youtube.com/embed/QdBZY2fkU-0?autoplay=1&mute=1&loop=1&playlist=QdBZY2fkU-0&controls=0&rel=0'
        title="Grand Theft Auto VI official trailer"
        allow='autoplay; encrypted-media; picture-in-picture'
        allowFullScreen
        loading='lazy'
        referrerPolicy="strict-origin-when-cross-origin"
      ></iframe>

      <div className='hero-media-overlay'>
        <span>DISCOVER YOUR NEXT ADVENTURE</span>
      </div>
    </div>
  </div>
</section>

);
};

export default Hero;
