'use client';

import React, { useState } from 'react';
import { Phone, MapPin, Clock, Pizza, ChevronDown, Star, ShoppingCart, X, Plus, Minus } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  desc: string;
  price: number;
  image: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

interface Testimonial {
  name: string;
  rating: number;
  text: string;
  date: string;
}

interface GalleryItem {
  id: number;
  title: string;
  emoji: string;
  desc: string;
}

interface OrderForm {
  name: string;
  phone: string;
  address: string;
  notes: string;
}

type Section = 'home' | 'menu' | 'gallery' | 'testimonials' | 'about' | 'contact';

export default function CicciosPizzeria() {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState<boolean>(false);
  const [orderForm, setOrderForm] = useState<OrderForm>({ name: '', phone: '', address: '', notes: '' });

  const menuItems: { pizzas: MenuItem[]; appetizers: MenuItem[]; desserts: MenuItem[] } = {
    pizzas: [
      { id: 1, name: 'Margherita', desc: 'Fresh mozzarella, basil, tomato sauce', price: 14, image: '🍕' },
      { id: 2, name: 'Pepperoni', desc: 'Classic pepperoni, mozzarella, tomato sauce', price: 16, image: '🍕' },
      { id: 3, name: 'Quattro Formaggi', desc: 'Four cheese blend, white sauce', price: 17, image: '🍕' },
      { id: 4, name: 'Diavola', desc: 'Spicy salami, hot peppers, mozzarella', price: 18, image: '🍕' },
      { id: 5, name: 'Vegetariana', desc: 'Seasonal vegetables, mozzarella, olive oil', price: 15, image: '🍕' },
      { id: 6, name: 'Prosciutto e Rucola', desc: 'Prosciutto, arugula, parmesan, cherry tomatoes', price: 19, image: '🍕' }
    ],
    appetizers: [
      { id: 7, name: 'Garlic Bread', desc: 'Homemade bread with garlic butter', price: 6, image: '🥖' },
      { id: 8, name: 'Bruschetta', desc: 'Toasted bread, tomatoes, basil, olive oil', price: 8, image: '🥖' },
      { id: 9, name: 'Caprese Salad', desc: 'Fresh mozzarella, tomatoes, basil', price: 10, image: '🥗' },
      { id: 10, name: 'Calamari Fritti', desc: 'Crispy fried calamari with marinara', price: 12, image: '🦑' }
    ],
    desserts: [
      { id: 11, name: 'Tiramisu', desc: 'Classic Italian coffee-soaked dessert', price: 8, image: '🍰' },
      { id: 12, name: 'Cannoli', desc: 'Crispy shell filled with sweet ricotta', price: 7, image: '🥐' },
      { id: 13, name: 'Panna Cotta', desc: 'Vanilla cream with berry compote', price: 7, image: '🍮' }
    ]
  };

  const testimonials: Testimonial[] = [
    { name: 'Sarah Johnson', rating: 5, text: 'Best pizza in town! The Margherita is absolutely authentic. Feels like I\'m back in Italy!', date: '2 weeks ago' },
    { name: 'Mike Rodriguez', rating: 5, text: 'Family-owned and it shows. Every pizza is made with love. The crust is perfect every time.', date: '1 month ago' },
    { name: 'Emily Chen', rating: 5, text: 'Been coming here for 10 years. Never disappoints! The staff treats you like family.', date: '3 weeks ago' },
    { name: 'David Martinez', rating: 5, text: 'The Diavola pizza is incredible! Just the right amount of spice. Delivery is always fast too.', date: '1 week ago' }
  ];

  const gallery: GalleryItem[] = [
    { id: 1, title: 'Wood-Fired Oven', emoji: '🔥', desc: 'Traditional Italian oven' },
    { id: 2, title: 'Fresh Dough', emoji: '🤲', desc: 'Hand-tossed daily' },
    { id: 3, title: 'Classic Margherita', emoji: '🍕', desc: 'Our signature pizza' },
    { id: 4, title: 'Cozy Dining', emoji: '🏠', desc: 'Family atmosphere' },
    { id: 5, title: 'Fresh Ingredients', emoji: '🍅', desc: 'Imported from Italy' },
    { id: 6, title: 'Happy Customers', emoji: '😊', desc: 'Serving smiles daily' }
  ];

  const addToCart = (item: MenuItem): void => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      setCart(cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: number, delta: number): void => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
    ).filter(item => item.quantity > 0));
  };

  const getTotal = (): string => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  };

  const handleOrderSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    alert(`Order placed! Total: $${getTotal()}\nWe'll call you at ${orderForm.phone} to confirm.`);
    setCart([]);
    setShowCart(false);
    setOrderForm({ name: '', phone: '', address: '', notes: '' });
  };

  const sections: Section[] = ['home', 'menu', 'gallery', 'testimonials', 'about', 'contact'];

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-green-600 via-white to-red-600 sticky top-0 z-50 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4 bg-white bg-opacity-95">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Pizza className="w-8 h-8 text-green-600" />
              <h1 className="text-2xl font-bold text-gray-800">Ciccio's Pizzeria</h1>
            </div>
            <div className="hidden md:flex gap-6 items-center">
              {sections.map(section => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`capitalize hover:text-green-600 transition-colors font-medium ${
                    activeSection === section ? 'text-green-600 font-bold' : 'text-gray-700'
                  }`}
                >
                  {section}
                </button>
              ))}
              <button
                onClick={() => setShowCart(true)}
                className="relative bg-red-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-red-700 transition-colors shadow-md"
              >
                <ShoppingCart className="w-5 h-5 inline mr-1" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border-4 border-green-600">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Your Order</h2>
                <button onClick={() => setShowCart(false)} className="text-gray-500 hover:text-gray-700">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {cart.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Your cart is empty</p>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center border-b border-gray-200 pb-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800">{item.name}</h3>
                          <p className="text-sm text-gray-600">${item.price} each</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="bg-green-100 p-1 rounded hover:bg-green-200 text-green-700"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-semibold w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="bg-green-100 p-1 rounded hover:bg-green-200 text-green-700"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                          <span className="font-bold text-red-600 w-16 text-right">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t-2 border-green-600 pt-4 mb-6">
                    <div className="flex justify-between text-xl font-bold">
                      <span className="text-gray-800">Total:</span>
                      <span className="text-red-600">${getTotal()}</span>
                    </div>
                  </div>

                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      {activeSection === 'home' && (
        <>
          <section className="relative bg-gradient-to-br from-green-700 via-white to-red-700 text-gray-800 py-24">
            <div className="absolute inset-0 bg-white opacity-80"></div>
            <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
              <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-800">
                Authentic Italian Pizza
              </h2>
              <p className="text-xl md:text-2xl mb-8 text-gray-700 font-medium">
                Made with love, served with passion
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button
                  onClick={() => setActiveSection('menu')}
                  className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
                >
                  View Our Menu
                </button>
               <button
  onClick={() => setActiveSection('menu')}
  className="bg-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-700 transition-colors shadow-lg"
>
  Order Online
</button>
              </div>
            </div>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
              <ChevronDown className="w-8 h-8 text-gray-700" />
            </div>
          </section>

          {/* Features */}
          <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center p-6">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Pizza className="w-8 h-8 text-green-700" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Fresh Ingredients</h3>
                  <p className="text-gray-600">
                    We use only the finest imported Italian ingredients for authentic taste
                  </p>
                </div>
                <div className="text-center p-6">
                  <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-red-700" />
                  </div>
                 
                  <p className="text-gray-600">
                    Hot and fresh pizza made to order for dine-in or takeout.
                  </p>
                </div>
                <div className="text-center p-6">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-green-700" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Local Favorite</h3>
                  <p className="text-gray-600">
                    Proudly serving South Plainfield since 1984.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Menu Section */}
      {activeSection === 'menu' && (
        <section className="py-16 bg-stone-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Menu</h2>
            
            {/* Pizzas */}
            <div className="mb-12">
              <h3 className="text-3xl font-bold mb-6 text-green-700">Pizzas</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {menuItems.pizzas.map((item) => (
                  <div key={item.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border-l-4 border-red-600">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl">{item.image}</span>
                        <h4 className="text-xl font-bold text-gray-800">{item.name}</h4>
                      </div>
                      <span className="text-red-600 font-bold text-lg">${item.price}</span>
                    </div>
                    <p className="text-gray-600 mb-4">{item.desc}</p>
                    <button
                      onClick={() => addToCart(item)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors w-full font-semibold"
                    >
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Appetizers */}
            <div className="mb-12">
              <h3 className="text-3xl font-bold mb-6 text-green-700">Appetizers</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {menuItems.appetizers.map((item) => (
                  <div key={item.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border-l-4 border-green-600">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl">{item.image}</span>
                        <h4 className="text-xl font-bold text-gray-800">{item.name}</h4>
                      </div>
                      <span className="text-red-600 font-bold text-lg">${item.price}</span>
                    </div>
                    <p className="text-gray-600 mb-4">{item.desc}</p>
                    <button
                      onClick={() => addToCart(item)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors w-full font-semibold"
                    >
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Desserts */}
            <div>
              <h3 className="text-3xl font-bold mb-6 text-green-700">Desserts</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {menuItems.desserts.map((item) => (
                  <div key={item.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border-l-4 border-red-600">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl">{item.image}</span>
                        <h4 className="text-xl font-bold text-gray-800">{item.name}</h4>
                      </div>
                      <span className="text-red-600 font-bold text-lg">${item.price}</span>
                    </div>
                    <p className="text-gray-600 mb-4">{item.desc}</p>
                    <button
                      onClick={() => addToCart(item)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors w-full font-semibold"
                    >
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {activeSection === 'gallery' && (
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Photo Gallery</h2>
            <p className="text-center text-gray-600 mb-12">A glimpse into our kitchen and dining room</p>
            <div className="grid md:grid-cols-3 gap-6">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="bg-gradient-to-br from-green-100 via-white to-red-100 p-8 rounded-lg shadow-md hover:shadow-xl transition-all hover:scale-105 cursor-pointer border-2 border-green-600"
                >
                  <div className="text-6xl mb-4 text-center">{item.emoji}</div>
                  <h3 className="text-xl font-bold text-center mb-2 text-gray-800">{item.title}</h3>
                  <p className="text-gray-600 text-center">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      {activeSection === 'testimonials' && (
        <section className="py-16 bg-stone-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">What Our Customers Say</h2>
            <p className="text-center text-gray-600 mb-12">Don't just take our word for it</p>
            <div className="grid md:grid-cols-2 gap-6">
              {testimonials.map((testimonial, idx) => (
                <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border-l-4 border-green-600">
                  <div className="flex items-center mb-4">
                    <div className="bg-gradient-to-br from-green-600 to-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mr-4">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-800">{testimonial.name}</h3>
                      <div className="flex gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-green-600 text-green-600" />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">{testimonial.date}</span>
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      {activeSection === 'about' && (
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">Our Story</h2>
            <div className="bg-gradient-to-r from-green-50 via-white to-red-50 p-8 rounded-lg shadow-md border-4 border-green-600">
              <p className="text-lg text-gray-700 mb-4">
                Ciccio's pizza has proudly been serving the South Plainfield community for over 40 years. Partners sev and Phil opened the fine Italian pizzeria/restaurant in March of 1984. Emigrating from Italy, they started the business at a very young age, after years of working at a family restaurant. 
                A few years later, they recruited Sev's brother, Carmine, who had previously worked as a chef in many of the finest, top-quality restaurants of Northern Italy. There he learned the art of cooking some of Italy's most delicious foods.
                </p>
                <p className="text-lg text-gray-700 mb-4">
                Ciccio's pizza uses only the freshest, finest ingredients to ensure all customers meals are of high quality each time they order. Its extensive menu includes some of the best and most palatable Italian dishes.
                </p>
                <p className="text-lg text-gray-700 mb-4">
                If, at any time, you are not satisfied with a Ciccio's item, please bring it to our attention, and we will be eager to correct the problem. Ask for Sev or Phil if you have any questions or comments.
                Try Ciccio's pizza and you will not be disappointed!
              </p>
          
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {activeSection === 'contact' && (
        <section className="py-16 bg-stone-50">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Visit Us</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-green-600">
                <h3 className="text-2xl font-bold mb-6 text-green-700">Contact Info</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 text-green-700 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Address</p>
                      <p className="text-gray-600">134 Maple Ave<br />South Plainfield, NJ 07080</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Phone</p>
                      <p className="text-gray-600">(908) 753-4060</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-6 h-6 text-green-700 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Hours</p>
                      <p className="text-gray-600">
                        Mon-Thu: 11am - 10pm<br />
                        Fri-Sat: 11am - 11pm<br />
                        Sunday: 12pm - 9pm
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-green-600 via-white to-red-600 text-gray-800 p-8 rounded-lg shadow-md">
                <div className="bg-white bg-opacity-95 p-6 rounded-lg">
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">Order Now!</h3>
                  <p className="mb-6 text-gray-700">
                    Call us or visit in person to place your order. We offer dine-in or takeout service.
                  </p>
                  <button
                    onClick={() => setShowCart(true)}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors w-full mb-3"
                  >
                    Order Online
                  </button>
                  <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors w-full">
                    Call (555) 123-4567
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex gap-1">
              <div className="w-3 h-6 bg-green-600 rounded"></div>
              <div className="w-3 h-6 bg-white rounded"></div>
              <div className="w-3 h-6 bg-red-600 rounded"></div>
            </div>
            <Pizza className="w-6 h-6" />
            <span className="text-xl font-bold">Ciccio's Pizzeria</span>
          </div>
          <p className="text-gray-400">
            © 2024 Ciccio's Pizzeria. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}