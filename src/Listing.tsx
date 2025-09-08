import type { FC } from 'react';

interface ListingItem {
  listing_id: number;
  url: string;
  MainImage?: {
    url_570xN: string;
  };
  title: string;
  currency_code: string;
  price: string;
  quantity: number;
}

interface ListingProps {
  items?: ListingItem[];
}

export const Listing: FC<ListingProps> = ({ items = [] }) => {
  if (!items || items.length === 0) {
    return <div>No items found</div>;
  }

  const formatTitle = (title: string) => {
    if (!title) return '';
    return title.length > 50 ? `${title.substring(0, 50)}…` : title;
  };

  const formatPrice = (currency: string, price: string) => {
    if (!price) return '';
    let formattedPrice: string;
    try {
      formattedPrice = parseFloat(price).toFixed(2);
    } catch {
      formattedPrice = price;
    }
    switch (currency) {
      case 'USD':
        return `$${formattedPrice}`;
      case 'EUR':
        return `€${formattedPrice}`;
      default:
        return `${formattedPrice} ${currency}`;
    }
  };

  const getQuantityLevel = (quantity: number) => {
    if (quantity <= 10) return 'level-low';
    if (quantity <= 20) return 'level-medium';
    return 'level-high';
  };

  return (
    <div className="item-list">
      {items.map((item) => (
        <div key={item.listing_id} className="item">
          <div className="item-image">
            <a href={item.url}>
              <img src={item.MainImage?.url_570xN} alt={item.title} />
            </a>
          </div>
          <div className="item-details">
            <p className="item-title">{formatTitle(item.title)}</p>
            <p className="item-price">
              {formatPrice(item.currency_code, item.price)}
            </p>
            <p className={`item-quantity ${getQuantityLevel(item.quantity)}`}>
              {item.quantity} left
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};