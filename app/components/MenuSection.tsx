'use client';

import { MenuItem } from '@/types/menu';

interface MenuSectionProps {
  id: string;
  title: string;
  icon: string;
  items: MenuItem[];
}

export default function MenuSection({ id, title, icon, items }: MenuSectionProps) {
  return (
    <section className="menu-section" id={id}>
      <h3 className="head-dish">
        <img src={icon} alt={`${title} Icon`} className="dish-icon" />
        <span className="head-dish-text">{title}</span>
      </h3>
      <ul className="sub-dishes collapsed" id={`${id}-menu`}>
        {items.map((item, index) => (
          <li key={index}>
            <img src={item.image} alt={item.name} className="dish-image" />
            <div className="item-details">
              <h4>{item.name}</h4>
              <p>{item.description}</p>
              <span className="price">{item.price}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
