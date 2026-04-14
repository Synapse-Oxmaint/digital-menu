import MenuSection from '@/components/MenuSection';
import { MenuSection as MenuSectionType } from '@/types/menu';
import Link from 'next/link';

// Define the data structure for menu items
const menuData: MenuSectionType[] = [
  {
    id: 'sandwiches',
    title: 'Sandwiches',
    icon: 'https://i.imgur.com/zhCtwWw.png',
    items: [
      {
        name: 'Masala Sandwich',
        description: 'Masala-flavored sandwich grilled without butter. A spicy and delicious choice.',
        price: '₹60',
        image: 'https://i.imgur.com/4LbN736.jpeg',
      },
    ],
  },
  {
    id: 'pizzas',
    title: 'Pizzas',
    icon: 'https://i.imgur.com/H4BnMZI.png',
    items: [
      {
        name: 'Onion Capsicum Pizza',
        description: 'Delicious pizza with onion and capsicum toppings.',
        price: 'Regular: ₹150 | Large: ₹200',
        image: '/onion_capsicum_pizza.jpg',
      },
      {
        name: 'Onion Tomato Capsicum Pizza',
        description: 'Delicious pizza with onion, tomato, and capsicum toppings.',
        price: 'Regular: ₹150 | Large: ₹200',
        image: '/onion_tomato_capsicum_pizza.jpg',
      },
      {
        name: 'Cheese Corn Pizza',
        description: 'Pizza loaded with cheese and corn for a delightful taste.',
        price: 'Regular: ₹170 | Large: ₹250',
        image: '/cheese_corn_pizza.jpg',
      },
      {
        name: 'Paneer Pizza',
        description: 'Delicious pizza topped with flavorful paneer.',
        price: 'Regular: ₹180 | Large: ₹280',
        image: '/paneer_pizza.jpg',
      },
      {
        name: 'Tandoori Paneer Pizza',
        description: 'Pizza with tandoori-flavored paneer for an exquisite taste.',
        price: 'Regular: ₹180 | Large: ₹280',
        image: '/tandoori_paneer_pizza.jpg',
      },
      {
        name: 'Schezwan Paneer Pizza',
        description: 'Spicy pizza with schezwan-flavored paneer topping.',
        price: 'Regular: ₹180 | Large: ₹280',
        image: '/schezwan_paneer_pizza.jpg',
      },
      {
        name: 'Margarita Pizza',
        description: 'Classic pizza with tomato, mozzarella, and basil.',
        price: 'Regular: ₹190 | Large: ₹290',
        image: '/margarita_pizza.jpg',
      },
      {
        name: 'Double Cheese Pizza',
        description: 'Pizza overloaded with a generous amount of cheese.',
        price: 'Regular: ₹200 | Large: ₹300',
        image: '/double_cheese_pizza.jpg',
      },
      {
        name: 'Farm Villa Pizza',
        description: 'Pizza with a mix of fresh vegetables for a farm-fresh taste.',
        price: 'Regular: ₹250 | Large: ₹350',
        image: '/farm_villa_pizza.jpg',
      },
    ],
  },
  {
    id: 'burgers',
    title: 'Burgers',
    icon: 'https://i.imgur.com/WPYctxy.png',
    items: [
      {
        name: 'Aloo Tikki Burger',
        description: 'Burger with a flavorful aloo tikki patty.',
        price: '₹50',
        image: '/aloo_tikki_burger.jpg',
      },
      {
        name: 'Veg Classic Burger',
        description: 'Classic vegetarian burger with a tasty patty.',
        price: '₹50',
        image: '/veg_classic_burger.jpg',
      },
      {
        name: 'Veg Cheese Burger',
        description: 'Burger loaded with delicious cheese.',
        price: '₹60',
        image: '/veg_cheese_burger.jpg',
      },
      {
        name: 'Veg Tandoori Burger',
        description: 'Burger with a tandoori-flavored vegetarian patty.',
        price: '₹70',
        image: '/veg_tandoori_burger.jpg',
      },
      {
        name: 'Tandoori Paneer Burger',
        description: 'Burger with tandoori-spiced paneer filling.',
        price: '₹80',
        image: '/tandoori_paneer_burger.jpg',
      },
    ],
  },
  {
    id: 'french-fries',
    title: 'French Fries',
    icon: 'https://i.imgur.com/t96fi0Y.png',
    items: [
      {
        name: 'Regular Salted Fries',
        description: 'Classic salted fries for a perfect snack.',
        price: '₹60',
        image: '/regular_salted_fries.jpg',
      },
      {
        name: 'Peri - Peri Fries',
        description: 'Fries with a spicy peri-peri seasoning.',
        price: '₹70',
        image: '/peri_peri_fries.jpg',
      },
      {
        name: 'Maggie Masala Fries',
        description: 'Fries with the flavorful touch of Maggie masala.',
        price: '₹70',
        image: '/maggie_masala_fries.jpg',
      },
      {
        name: 'Cheesy Fries',
        description: 'Fries topped with melted cheese for the ultimate indulgence.',
        price: '₹90',
        image: '/cheesy_fries.jpg',
      },
    ],
  },
  {
    id: 'maggi',
    title: 'Maggi',
    icon: 'https://i.imgur.com/8Kir9W1.png',
    items: [
      {
        name: 'Masala Maggi',
        description: 'Maggi noodles with a flavorful masala twist.',
        price: '₹40',
        image: '/masala_maggi.jpg',
      },
      {
        name: 'Double Masala Maggi',
        description: 'Maggi noodles with an extra dose of masala goodness.',
        price: '₹50',
        image: '/double_masala_maggi.jpg',
      },
      {
        name: 'Vegetable Maggi',
        description: 'Maggi noodles loaded with fresh vegetables.',
        price: '₹50',
        image: '/vegetable_maggi.jpg',
      },
      {
        name: 'Cheese Maggi',
        description: 'Maggi noodles with a generous topping of cheese.',
        price: '₹60',
        image: '/cheese_maggi.jpg',
      },
      {
        name: 'Tandoori Cheese Maggi',
        description: 'Maggi noodles with tandoori-spiced cheese.',
        price: '₹65',
        image: '/tandoori_cheese_maggi.jpg',
      },
      {
        name: 'Schezwan Cheese Maggi',
        description: 'Maggi noodles with a spicy Schezwan and cheese combo.',
        price: '₹70',
        image: '/schezwan_cheese_maggi.jpg',
      },
      {
        name: 'Corn Cheese Maggi',
        description: 'Maggi noodles with sweet corn and cheese.',
        price: '₹80',
        image: '/corn_cheese_maggi.jpg',
      },
      {
        name: 'Spicy Green Chilli Maggi',
        description: 'Maggi noodles with a kick of spicy green chillies.',
        price: '₹60',
        image: '/spicy_green_chilli_maggi.jpg',
      },
    ],
  },
  {
    id: 'south-indian',
    title: 'South Indian',
    icon: 'https://i.imgur.com/yU0MxXW.png',
    items: [
      {
        name: 'Masala Dosa',
        description: 'Dosa filled with flavorful masala.',
        price: '₹60',
        image: '/masala_dosa.jpg',
      },
      {
        name: 'Masala Cheese Dosa',
        description: 'Dosa topped with masala and gooey cheese.',
        price: '₹70',
        image: '/masala_cheese_dosa.jpg',
      },
      {
        name: 'Tandoori Paneer Dosa',
        description: 'Dosa filled with tandoori-flavored paneer.',
        price: '₹80',
        image: '/tandoori_paneer_dosa.jpg',
      },
      {
        name: 'Mysore Dosa',
        description: 'Dosa with a spicy and tangy mysore chutney.',
        price: '₹100',
        image: '/mysore_dosa.jpg',
      },
      {
        name: 'Pizza Dosa',
        description: 'Dosa with pizza toppings for a fusion delight.',
        price: '₹130',
        image: '/pizza_dosa.jpg',
      },
    ],
  },
  {
    id: 'cold-coffee',
    title: 'Cold Coffee',
    icon: 'https://i.imgur.com/RNK0VTX.png',
    items: [
      {
        name: 'Classic Cold Coffee',
        description: 'The classic cold coffee for coffee lovers.',
        price: '₹65',
        image: '/classic_cold_coffee.jpg',
      },
      {
        name: 'Chocolate Cold Coffee',
        description: 'Cold coffee with a rich chocolatey flavor.',
        price: '₹70',
        image: '/chocolate_cold_coffee.jpg',
      },
      {
        name: 'Cold Coffee with Ice Cream',
        description: 'Cold coffee served with a scoop of ice cream for extra delight.',
        price: '₹80',
        image: '/cold_coffee_with_ice_cream.jpg',
      },
      {
        name: 'Shyamli Special Cold Coffee',
        description: 'Our special blend of cold coffee for a unique taste.',
        price: '₹100',
        image: '/shyamli_special_cold_coffee.jpg',
      },
    ],
  },
  {
    id: 'shakes',
    title: 'Shakes',
    icon: 'https://i.imgur.com/R9wAAy7.png',
    items: [
      {
        name: 'Oreo Shake',
        description: 'Creamy shake with the delicious flavor of Oreo cookies.',
        price: '₹70',
        image: '/oreo_shake.jpg',
      },
      {
        name: 'Chocolate Shake',
        description: 'Rich and chocolaty shake for chocolate lovers.',
        price: '₹80',
        image: '/chocolate_shake.jpg',
      },
      {
        name: 'Butterscotch Shake',
        description: 'Smooth shake with the classic flavor of butterscotch.',
        price: '₹80',
        image: '/butterscotch_shake.jpg',
      },
      {
        name: 'Kitkat Shake',
        description: 'Shake featuring the crunch of Kitkat chocolate.',
        price: '₹90',
        image: '/kitkat_shake.jpg',
      },
      {
        name: 'Choco Chips Shake',
        description: 'Shake with delightful choco chips for added texture.',
        price: '₹90',
        image: '/choco_chips_shake.jpg',
      },
      {
        name: 'Paan Shake',
        description: 'Unique shake infused with the flavors of paan.',
        price: '₹70',
        image: '/paan_shake.jpg',
      },
      {
        name: 'Blueberry Shake',
        description: 'Refreshing shake with the goodness of blueberries.',
        price: '₹70',
        image: '/blueberry_shake.jpg',
      },
      {
        name: 'Rose Shake',
        description: 'Exquisite shake featuring the floral essence of rose.',
        price: '₹80',
        image: '/rose_shake.jpg',
      },
      {
        name: 'Brownie Shake',
        description: 'Indulgent shake with chunks of delicious brownie.',
        price: '₹90',
        image: '/brownie_shake.jpg',
      },
      {
        name: 'Strawberry Shake',
        description: 'Sweet and fruity shake featuring juicy strawberries.',
        price: '₹70',
        image: '/strawberry_shake.jpg',
      },
      {
        name: 'Nutella Shake',
        description: 'Irresistible shake with the rich taste of Nutella.',
        price: '₹100',
        image: '/nutella_shake.jpg',
      },
      {
        name: 'Blackcurrant Shake',
        description: 'Luscious shake featuring the flavor of blackcurrants.',
        price: '₹90',
        image: '/blackcurrant_shake.jpg',
      },
    ],
  },
  {
    id: 'others',
    title: 'Others',
    icon: 'https://i.imgur.com/8xq9JNu.png',
    items: [
      {
        name: 'Bake Samosa (Patties)',
        description: 'Delicious baked samosa patties.',
        price: '₹35',
        image: '/bake_samosa_patties.jpg',
      },
      {
        name: 'Indori Khopra Patties',
        description: 'Specialty patties with coconut filling, inspired by Indori flavors.',
        price: '₹30',
        image: '/indori_khopra_patties.jpg',
      },
      {
        name: 'Katori Chat',
        description: 'Chat served in edible katoris for a delightful experience.',
        price: '₹40',
        image: '/katori_chat.jpg',
      },
      {
        name: 'Pav Bhaji',
        description: 'A popular Indian street food featuring a spicy vegetable curry served with pav.',
        price: '₹50',
        image: '/pav_bhaji.jpg',
      },
      {
        name: 'Cheese Stuffed Bun',
        description: 'Soft and fluffy buns stuffed with gooey cheese.',
        price: '₹70',
        image: '/cheese_stuffed_bun.jpg',
      },
      {
        name: 'Pastries',
        description: 'Assorted pastries for a sweet treat.',
        price: 'As per the price',
        image: '/pastries.jpg',
      },
      {
        name: 'Cold Drinks',
        description: 'Refreshing cold drinks to quench your thirst.',
        price: 'As per the price',
        image: '/cold_drinks.jpg',
      },
    ],
  },
];

export default function Home() {
  return (
    <div className="menu-container">
      <div className="menu-card">
        <header className="menu-card-header">
          <img
            src="https://i.imgur.com/Z9rPxj1.png"
            alt="Shyamli Cafeteria Logo"
            className="logo"
          />
          <h1>Shyamli Cafeteria</h1>
          <h2>DIGITAL MENU CARD</h2>
        </header>
        
        <div className="garland">
          <img 
            src="https://i.imgur.com/QQSBdPV.png" 
            alt="Garland" 
            className="garland-image"
          />
        </div>

        <main className="menu-card-body">
          {menuData.map((section) => (
            <MenuSection
              key={section.id}
              id={section.id}
              title={section.title}
              icon={section.icon}
              items={section.items}
            />
          ))}
        </main>
        
        <div className="ribbon">Cakes are Available on orders</div>
        
        <footer className="menu-card-footer">
          <p>
            <a 
              href="https://shyamli.my.canva.site/abir-gupta" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Made with ❤️ by CHRE
            </a>
          </p>
          <div className="call-me">
            <p>
              Call me: <a href="tel:+9413322468">9413322468</a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
