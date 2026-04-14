export interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}

export interface MenuData {
  id: string;
  title: string;
  icon: string;
  items: MenuItem[];
}
