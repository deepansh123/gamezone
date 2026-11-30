import { useTranslation } from 'react-i18next';
import './Footer.scss';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-game-icon">🎮</span>
              <span>GameZone</span>
            </div>

            <p>{t('footer.description')}</p>

            <div className="footer-socials">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="ig Instagram">ig</a>
              <a href="#" aria-label="Twitter">X</a>
              <a href="#" aria-label="YouTube">▶</a>
            </div>
          </div>

          <div className="footer-links">
            <div>
              <h4>{t('footer.explore')}</h4>
              <a href="#games">{t('footer.allGames')}</a>
              <a href="#games">{t('footer.bestDeals')}</a>
              <a href="#games">{t('footer.preOrders')}</a>
              <a href="#games">{t('footer.newReleases')}</a>
            </div>

            <div>
              <h4>{t('footer.platforms')}</h4>
              <a href="#games">{t('footer.pc')}</a>
              <a href="#games">{t('footer.playstation')}</a>
              <a href="#games">{t('footer.xbox')}</a>
              <a href="#games">{t('footer.nintendo')}</a>
            </div>

            <div>
              <h4>{t('footer.support')}</h4>
              <a href="#">{t('footer.helpCenter')}</a>
              <a href="#">{t('footer.contactUs')}</a>
              <a href="#">{t('footer.faqs')}</a>
              <a href="#">{t('footer.aboutUs')}</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} GameZone. {t('footer.rights')}
          </p>

          <div>
            <a href="#">{t('footer.privacy')}</a>
            <a href="#">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
