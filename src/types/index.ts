export interface Amenity {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "rooms" | "common" | "food" | "exterior";
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  duration: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}