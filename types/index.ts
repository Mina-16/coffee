export interface NavLink {
  href: string;
  label: string;
}

export interface MenuItem {
  id: number;
  img: string;
  alt: string;
  name: string;
  description: string;
  price: string;
}

export interface AboutItem {
  title: string;
  description: string;
}

export interface BookingForm {
  name: string;
  email: string;
  persons: string;
  date: string;
  time: string;
  message: string;
}