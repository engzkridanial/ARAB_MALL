import React, { useState, useEffect } from 'react';

const ArabMall = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      };
      setCurrentTime(now.toLocaleDateString('ar-SA', options));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const categories = [
    { id: 'fashion', name: 'الموضة', icon: '👗' },
    { id: 'electronics', name: 'الإلكترونيات', icon: '📱' },
    { id: 'home', name: 'المنزل', icon: '🏠' },
    { id: 'beauty', name: 'الجمال', icon: '💄' },
    { id: 'food', name: 'المطاعم', icon: '🍔' },
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'عباية مطرزة فاخرة',
      price: '299 ر.س',
      originalPrice: '399 ر.س',
      category: 'fashion',
      discount: '25%',
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=200&fit=crop'
    },
    {
      id: 2,
      name: 'هاتف ذكي حديث',
      price: '2499 ر.س',
      originalPrice: '2999 ر.س',
      category: 'electronics',
      discount: '17%',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=200&fit=crop'
    },
    {
      id: 3,
      name: 'سجادة عربية تقليدية',
      price: '899 ر.س',
      originalPrice: '1199 ر.س',
      category: 'home',
      discount: '25%',
      image: 'https://images.unsplash.com/photo-1544991185-13fe5d113fe3?w=400&h=200&fit=crop'
    },
    {
      id: 4,
      name: 'مجموعة عطور فاخرة',
      price: '599 ر.س',
      originalPrice: '799 ر.س',
      category: 'beauty',
      discount: '25%',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=200&fit=crop'
    },
    {
      id: 5,
      name: 'مجوهرات ذهبية',
      price: '1599 ر.س',
      originalPrice: '1999 ر.س',
      category: 'fashion',
      discount: '20%',
      image: 'https://images.unsplash.com/photo-1481437156560-3205f6a55735?w=400&h=200&fit=crop'
    },
    {
      id: 6,
      name: 'ساعة ذكية',
      price: '899 ر.س',
      originalPrice: '1099 ر.س',
      category: 'electronics',
      discount: '18%',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=200&fit=crop'
    },
    {
      id: 7,
      name: 'ديكور عربي تقليدي',
      price: '499 ر.س',
      originalPrice: '699 ر.س',
      category: 'home',
      discount: '29%',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=200&fit=crop'
    },
    {
      id: 8,
      name: 'مكياج فاخر',
      price: '399 ر.س',
      originalPrice: '499 ر.س',
      category: 'beauty',
      discount: '20%',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=200&fit=crop'
    }
  ];

  const specialOffers = [
    {
      id: 1,
      title: 'خصم 30% على الملابس',
      description: 'استفد من خصم خاص على جميع تشكيلة الملابس',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'عروض الإلكترونيات',
      description: 'خصومات تصل إلى 25% على أحدث الأجهزة',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=200&fit=crop'
    },
  ];

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-background text-foreground'}`}>
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold">مول العرب</div>
            </div>
            
            {/* Time Display */}
            <div className="hidden md:flex flex-col items-center">
              <div className="text-sm">{currentTime}</div>
            </div>

            <nav className="hidden md:flex space-x-8">
              <a href="#" className="hover:text-accent transition-colors">الرئيسية</a>
              <a href="#" className="hover:text-accent transition-colors">المتاجر</a>
              <a href="#" className="hover:text-accent transition-colors">العروض</a>
              <a href="#" className="hover:text-accent transition-colors">الفعاليات</a>
              <a href="#" className="hover:text-accent transition-colors">اتصل بنا</a>
            </nav>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 hover:bg-primary-foreground/10 rounded-lg transition-colors"
              >
                <span className="sr-only">وضع الظلام</span>
                {isDarkMode ? '☀️' : '🌙'}
              </button>
              <button className="p-2 hover:bg-primary-foreground/10 rounded-lg transition-colors">
                <span className="sr-only">بحث</span>
                🔍
              </button>
              <button className="p-2 hover:bg-primary-foreground/10 rounded-lg transition-colors">
                <span className="sr-only">عربة التسوق</span>
                🛒
              </button>
              <button className="p-2 hover:bg-primary-foreground/10 rounded-lg transition-colors">
                <span className="sr-only">الحساب</span>
                👤
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/20 to-accent/20 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            مرحباً بك في مول العرب
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            وجهتك الأولى للتسوق الراقي بتجربة عربية أصيلة
          </p>
          <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-colors">
            ابدأ التسوق الآن
          </button>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">العروض الخاصة</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {specialOffers.map((offer) => (
              <div key={offer.id} className="bg-background rounded-2xl shadow-lg overflow-hidden">
                <img 
                  src={offer.image} 
                  alt={offer.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{offer.title}</h3>
                  <p className="text-muted-foreground">{offer.description}</p>
                  <button className="mt-4 bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                    شاهد العرض
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">فئات التسوق</h2>
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-3 rounded-full ${
                activeCategory === 'all'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              } transition-colors`}
            >
              الكل
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full flex items-center space-x-2 ${
                  activeCategory === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                } transition-colors`}
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={`py-16 ${isDarkMode ? 'bg-gray-800' : 'bg-muted'}`}>
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-bold text-center mb-12 ${isDarkMode ? 'text-white' : 'text-foreground'}`}>منتجات مميزة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className={`rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow ${
                isDarkMode ? 'bg-gray-700 text-white' : 'bg-background text-foreground'
              }`}>
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  {product.discount && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
                      خصم {product.discount}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <p className="text-primary font-bold text-xl">{product.price}</p>
                    {product.originalPrice && (
                      <p className="text-gray-400 line-through text-sm">{product.originalPrice}</p>
                    )}
                  </div>
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors">
                    أضف إلى السلة
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={`py-20 ${isDarkMode ? 'bg-gray-900' : ''}`}>
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=400&fit=crop" 
                alt="داخل مول العرب يظهر تصميم عربي حديث مع نافورة وأشجار النخيل"
                className="rounded-2xl shadow-lg"
              />
            </div>
            <div>
              <h2 className={`text-3xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-foreground'}`}>عن مول العرب</h2>
              <p className={`text-lg mb-6 ${isDarkMode ? 'text-gray-300' : 'text-muted-foreground'}`}>
                مول العرب هو وجهة التسوق الراقية التي تجمع بين الأصالة العربية والحداثة العالمية. 
                نسعى لتقديم تجربة تسوق فريدة تجمع بين أفضل العلامات التجارية والخدمات المتميزة.
              </p>
              <p className={`text-lg mb-8 ${isDarkMode ? 'text-gray-300' : 'text-muted-foreground'}`}>
                مع أكثر من 200 متجر ومرافق ترفيهية متكاملة، نضمن لك تجربة تسوق لا تُنسى في أجواء عربية أصيلة.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-2">200+</div>
                  <div className={isDarkMode ? 'text-gray-300' : 'text-muted-foreground'}>متجر</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-2">50+</div>
                  <div className={isDarkMode ? 'text-gray-300' : 'text-muted-foreground'}>مطعم</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-2">7</div>
                  <div className={isDarkMode ? 'text-gray-300' : 'text-muted-foreground'}>دور سينما</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-2">24/7</div>
                  <div className={isDarkMode ? 'text-gray-300' : 'text-muted-foreground'}>خدمة</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">مول العرب</h3>
              <p className="text-primary-foreground/80">
                وجهتك الأولى للتسوق الراقي بتجربة عربية أصيلة
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">روابط سريعة</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">عن المول</a></li>
                <li><a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">المتاجر</a></li>
                <li><a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">العروض</a></li>
                <li><a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">الفعاليات</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">خدمة العملاء</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">اتصل بنا</a></li>
                <li><a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">الأسئلة الشائعة</a></li>
                <li><a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">شروط الاستخدام</a></li>
                <li><a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">سياسة الخصوصية</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">تابعنا</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">فيسبوك</a>
                <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">تويتر</a>
                <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">انستغرام</a>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">

            <p className="text-primary-foreground/60">
              تصميم بشمهندس زكري دانيال
            </p>

            <p className="text-primary-foreground/60">
              © 2024 مول العرب. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ArabMall;
