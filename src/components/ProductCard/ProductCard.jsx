// 
import { ShoppingCart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './ProductCard.scss';
const ProductCard = ({ product }) => {
  // const { t } = useTranslation();
  const { t, i18n } = useTranslation();
  const formatPrice = (price) => {
  return new Intl.NumberFormat(i18n.language, {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};
  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        <img
          src={product.image}
          alt={`${product.name} game cover`}
          loading="lazy"
          decoding="async"
          width="300"
          height="400"
        />
        {product.badge && (
          <span className="product-badge">
            {product.badge === 'Pre-order'
              ? t('preOrder')
              : product.badge}
          </span>
        )}
        <span className="discount-badge">
          -{product.discount}% {t('off')}
        </span>
      </div>
      <div className="product-details">
        <h3>{product.name}</h3>
        <div className="product-meta">
          <span>{product.platform}</span>
          <span>{product.region}</span>
        </div>
        <div className="product-pricing">
          <div>
            {/* <strong>${product.price.toFixed(2)}</strong>
            <del>${product.originalPrice.toFixed(2)}</del> */}
            <strong>{formatPrice(product.price)}</strong>
            <del>{formatPrice(product.originalPrice)}</del>
          </div>
          <button className="buy-button" type="button">
            <ShoppingCart size={16} aria-hidden="true" />
            {t('buyNow')}
          </button>
        </div>
      </div>
    </article>
  );
};
export default ProductCard;
