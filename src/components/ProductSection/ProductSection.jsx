// import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import products from '../../data/products';
import ProductCard from '../ProductCard/ProductCard';
import './ProductSection.scss';

const ProductSection = () => {
const { t } = useTranslation();

return (
  <section className='product-section' id='games'>
    <div className='product-container'>
    {/* Section heading */}
    <div className='product-section-header'>
      <div>
        <span className='section-label'>{t('popularGames')}</span>
        <h2>{t('bestDeals')}</h2>
      </div>
      {/* <a href='#games' className='view-all-button'>
        {t('viewAll')}
        <ArrowRight size={17} />
      </a> */}
    </div>
    {/* Product grid */}
    <div className='product-grid'>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </div>
</section>

);
};

export default ProductSection;
