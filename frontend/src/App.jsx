import React, { useEffect, useState } from "react";
import LoginPage from "./LoginPage.jsx";
import UserDash from "./userDash.jsx";
import {
  Camera,
  Coffee,
  CalendarDays,
  Gift,
  Star,
  Clock3,
  Wallet,
  Users,
  Droplet,
  Files,
  Shirt,
  Leaf,
  Heart,
  Wifi,
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle,
} from "lucide-react";
import "./App.css";

const offerCards = [
  {
    title: "Photo Studio Services",
    description: "Portraits, Birthday, family and more. Perfectly captured",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    icon: Camera,
  },
  {
    title: "Cafe",
    description: "Specialty coffee, drinks and snacks. to fuel your day",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    icon: Coffee,
  },
  {
    title: "Packages and Promo",
    description: "Affordable packages and exclusive promos for you.",
    image:
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80",
    icon: Gift,
  },
  {
    title: "Easy Booking",
    description: "Book your session online in just a few simple steps.",
    image:
      "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=900&q=80",
    icon: CalendarDays,
  },
];

const miniCards = [
  {
    title: "Easy Booking Online",
    description: "Booking anytime, anywhere",
    icon: CalendarDays,
  },
  {
    title: "Professional Quality",
    description: "High quality photos and services",
    icon: Camera,
  },
  {
    title: "Cozy Cafe Experience",
    description: "Relax and enjoy your coffees",
    icon: Coffee,
  },
  {
    title: "Customer Satisfaction",
    description: "We make every moment special",
    icon: Star,
  },
];

const customerImages = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=100&q=80",
];

const servicesCards = [
  {
    title: "Portrait Sessions",
    description:
      "Individual, Couple, family, and maternity portraits tailored to your story.",
    image:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80",
    icon: Camera,
  },
  {
    title: "Events Coverage",
    description:
      "Birthdays, corporate events, Anniversaries, and special occasions captured professionally.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
    icon: Star,
  },
  {
    title: "Product Photography",
    description:
      "High-quality product shots that highlight your brand and drive attention.",
    image:
      "https://images.unsplash.com/photo-1526178613552-2b45c6c302f0?auto=format&fit=crop&w=900&q=80",
    icon: Gift,
  },
  {
    title: "Studio Rentals",
    description:
      "Rent our professional studio with equipment for your creative projects.",
    image:
      "https://images.unsplash.com/photo-1595853035070-59a39fe84de3?auto=format&fit=crop&w=900&q=80",
    icon: CalendarDays,
  },
];

const topPackages = [
  {
    title: "Solo Package",
    price: "₱ 1,000",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
    features: [
      { icon: Clock3, text: "15 minutes session" },
      { icon: Wallet, text: "1pc A4/2 pcs 4R/2pcs wallet printout" },
      { icon: Users, text: "1 pax" },
      { icon: Droplet, text: "1 color backdrop" },
      { icon: Files, text: "All soft copy will be sent via google drive" },
    ],
  },
  {
    title: "Me & UU",
    price: "₱ 1,000",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80",
    features: [
      { icon: Clock3, text: "15 minutes session" },
      { icon: Wallet, text: "1pc A4/2 pcs 4R/2pcs wallet printout" },
      { icon: Users, text: "1 pax" },
      { icon: Droplet, text: "1 color backdrop" },
      { icon: Files, text: "All soft copy will be sent via google drive" },
    ],
  },
  {
    title: "Me & My friends package U",
    price: "₱ 1,000",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    features: [
      { icon: Clock3, text: "15 minutes session" },
      { icon: Wallet, text: "1pc A4/2 pcs 4R/2pcs wallet printout" },
      { icon: Users, text: "1 pax" },
      { icon: Droplet, text: "1 color backdrop" },
      { icon: Files, text: "All soft copy will be sent via google drive" },
    ],
  },
];

const widePackages = [
  {
    title: "Birthday Package",
    price: "₱ 1,500",
    image:
      "https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e?auto=format&fit=crop&w=900&q=80",
    features: [
      { icon: Clock3, text: "20 minutes session" },
      { icon: Droplet, text: "1 color backdrop" },
      { icon: Shirt, text: "1 to 2 change outfit" },
      { icon: Wallet, text: "1pc A4/2 pcs 4R/2pcs wallet printout" },
      { icon: Files, text: "All soft copy will be sent via google drive" },
    ],
  },
  {
    title: "Family Package",
    price: "₱ 1,500",
    image:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80",
    features: [
      { icon: Clock3, text: "20 minutes session" },
      { icon: Droplet, text: "1 color backdrop" },
      { icon: Shirt, text: "1 to 2 change outfit" },
      { icon: Wallet, text: "1pc A4/2 pcs 4R/2pcs wallet printout" },
      { icon: Files, text: "All soft copy will be sent via google drive" },
    ],
  },
];

const menuCards = [
  {
    title: "Classics",
    icon: Coffee,
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=700&q=80",
    items: [
      { name: "Americano", price: "₱70" },
      { name: "Cappuccino", price: "₱110" },
      { name: "Spanish Latte", price: "₱105" },
      { name: "Caramel Macchiato", price: "₱105" },
    ],
  },
  {
    title: "Signatures",
    icon: Star,
    image:
      "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=700&q=80",
    items: [
      { name: "Chocnut Latte", price: "₱70" },
      { name: "Triple Chocolate Latte", price: "₱110" },
    ],
  },
  {
    title: "Matcha",
    icon: Leaf,
    image:
      "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=700&q=80",
    items: [
      { name: "Classic matcha", price: "₱130" },
      { name: "Dirty matcha", price: "₱145" },
      { name: "Chocnut matcha", price: "₱105" },
      { name: "Strawberry matcha", price: "₱105" },
    ],
  },
  {
    title: "Soda",
    icon: Droplet,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80",
    items: [
      { name: "Sparkling Mango", price: "₱75" },
      { name: "Sparkling Strawberry", price: "₱75" },
      { name: "Sparkling Blueberry", price: "₱75" },
      { name: "Sparkling Green Apple", price: "₱65" },
    ],
  },
];

const menuFeatures = [
  {
    title: "Cozy Place",
    description: "A relaxing space to enjoy great coffee and moments",
    icon: Camera,
  },
  {
    title: "Quality drinks",
    description: "Made with premium ingredients, always fresh",
    icon: Coffee,
  },
  {
    title: "Made with Love",
    description: "Every cup is crafted with care and passion",
    icon: Heart,
  },
  {
    title: "Free Wi-Fi",
    description: "Stay connected while you sip and relax",
    icon: Wifi,
  },
  {
    title: "Easy Booking",
    description: "Book your session or visit us anytime.",
    icon: CalendarDays,
  },
];

const aboutStats = [
  { number: "500+", label: "Happy Customers" },
  { number: "4.9", label: "Customer Rating" },
  { number: "100+", label: "Photo Sessions" },
  { number: "2-in-1", label: "Studio & Cafe" },
];

const contactDetails = [
  {
    title: "Location",
    text: "CAV Photo Studio & Cafe, Your City",
    icon: MapPin,
  },
  {
    title: "Phone",
    text: "+63 912 345 6789",
    icon: Phone,
  },
  {
    title: "Email",
    text: "cavstudioandcafe@gmail.com",
    icon: Mail,
  },
  {
    title: "Open Hours",
    text: "Mon - Sun | 9:00 AM - 8:00 PM",
    icon: Clock3,
  },
];

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [showLoginPage, setShowLoginPage] = useState(false);
  const [showUserDash, setShowUserDash] = useState(false);
  
  const openLoginPage = () => {
    setShowLoginPage(true);
    setShowUserDash(false);
    window.scrollTo(0, 0);
  };
  
  const openUserDash = () => {
    setShowLoginPage(false);
    setShowUserDash(true);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const handleScroll = () => {
      let current = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 140;

        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id");
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (showUserDash) {
    return <UserDash />;
  }
  
  if (showLoginPage) {
    return <LoginPage onLoginSuccess={openUserDash} />;
  }
  return (
    <main className="page">
      <header className="header">
        <div className="logoBox">
          <div className="logo">
            C<span>A</span>V
          </div>
          <p className="logoSubtitle">PHOTO STUDIO & CAFE</p>
        </div>

        <nav className="navbar">
          <a className={activeSection === "home" ? "active" : ""} href="#home">
            Home
          </a>

          <a
            className={activeSection === "services" ? "active" : ""}
            href="#services"
          >
            Our services
          </a>

          <a
            className={activeSection === "packages" ? "active" : ""}
            href="#packages"
          >
            Packages
          </a>

          <a className={activeSection === "menu" ? "active" : ""} href="#menu">
            Cafe Menu
          </a>

          <a className={activeSection === "about" ? "active" : ""} href="#about">
            About Us
          </a>

          <a
            className={activeSection === "contact" ? "active" : ""}
            href="#contact"
          >
            Contact
          </a>
        </nav>

        <div className="headerButtons">
          <button className="btn outlineBtn">
            <Coffee size={22} fill="black" />
            View Cafe Menu
          </button>

          <button className="btn brownBtn" onClick={openLoginPage}>
            <CalendarDays size={17} />
            Book a Session
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="heroLeft">
          <p className="tagline">CAPTURE MOMENTS, CREATE MEMORIES</p>

          <h1>CAV Photo Studio & Cafe</h1>

          <p className="heroText">
            A creative space where beautiful portraits meet specialty coffee.
            Let&apos;s make your moments and coffee breaks unforgettable.
          </p>

          <div className="heroButtons">
            <button className="btn brownBtn heroBtn" onClick={openLoginPage}>
              <CalendarDays size={17} />
              Book a Session
            </button>

            <button className="btn outlineBtn heroBtn">
              <Coffee size={22} fill="black" />
              View Cafe Menu
            </button>
          </div>

          <div className="trustRow">
            <div className="trusted">
              <div className="avatars">
                {customerImages.map((image, index) => (
                  <img key={image} src={image} alt={`Customer ${index + 1}`} />
                ))}
              </div>

              <p>
                Trusted by <strong>500+</strong> customers
              </p>
            </div>

            <div className="rating">
              <Star size={30} fill="#c6a700" color="#c6a700" />
              <p>
                <strong>4.9</strong> (100 reviews)
              </p>
            </div>
          </div>
        </div>

        <div className="heroRight">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1800&q=90"
            alt="CAV studio and cafe interior"
          />
          <div className="fade"></div>
        </div>
      </section>

      <section className="offerSection" id="offer">
        <div className="offerTitle">
          <h2>What We Offer</h2>
          <div className="titleLine"></div>
          <p>
            Photo session in every Milestone. Crafted with creativity and served
            with great cafe
          </p>
        </div>

        <div className="offerGrid">
          {offerCards.map(({ title, description, image, icon: Icon }) => (
            <article className="offerCard" key={title}>
              <div className="offerImage">
                <img src={image} alt={title} />

                <span className="iconCircle">
                  <Icon size={24} fill={title === "Cafe" ? "black" : "none"} />
                </span>
              </div>

              <div className="offerText">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="miniGrid">
          {miniCards.map(({ title, description, icon: Icon }) => (
            <article className="miniCard" key={title}>
              <span className="miniIcon">
                <Icon
                  size={24}
                  fill={title === "Customer Satisfaction" ? "black" : "none"}
                />
              </span>

              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="servicesPage" id="services">
        <div className="servicesTop">
          <div className="servicesIntro">
            <p className="sectionSmallTitle">OUR SERVICES</p>

            <div className="servicesDivider">
              <span></span>
              <Camera size={24} fill="#9a4a45" color="#9a4a45" />
              <span></span>
            </div>

            <h2>
              Services <span>We Offer</span>
            </h2>

            <p className="servicesDescription">
              From timeless portraits to special moments, We capture it all
              beautifully for you.
            </p>
          </div>

          <div className="servicesHeroImage">
            <img
              src="https://images.unsplash.com/photo-1595853035070-59a39fe84de3?auto=format&fit=crop&w=1400&q=90"
              alt="Photo studio setup"
            />
          </div>
        </div>

        <div className="servicesCardsGrid">
          {servicesCards.map(({ title, description, image, icon: Icon }) => (
            <article className="serviceBox" key={title}>
              <div className="serviceBoxImage">
                <img src={image} alt={title} />

                <span>
                  <Icon size={22} />
                </span>
              </div>

              <div className="serviceBoxText">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="qualityBanner">
          <div className="qualityIcon">
            <Star size={34} />
          </div>

          <div className="qualityInfo">
            <h3>Professional Quality, Every Time</h3>
            <p>
              We use top-tier equipment and creative expertise to deliver
              stunning results.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80"
            alt="Camera"
          />
        </div>
      </section>

      <section className="packagesSection" id="packages">
        <div className="packagesHeader">
          <h2>
            Choose The Perfect Package
            <br />
            For Your Moments
          </h2>

          <p>
            Professional Photography packages crafted for every moment,
            <br />
            every story, every you.
          </p>
        </div>

        <div className="topPackageGrid">
          {topPackages.map(({ title, price, image, features }) => (
            <article className="packageCard" key={title}>
              <img src={image} alt={title} className="packageImage" />

              <div className="packageContent">
                <h3>{title}</h3>

                <ul>
                  {features.map(({ icon: Icon, text }) => (
                    <li key={text}>
                      <Icon size={18} />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>

                <div className="packageFooter">
                  <strong>{price}</strong>
                  <button onClick={openLoginPage}>Book now</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="widePackageGrid">
          {widePackages.map(({ title, price, image, features }) => (
            <article className="widePackageCard" key={title}>
              <img src={image} alt={title} />

              <div className="widePackageContent">
                <h3>{title}</h3>

                <ul>
                  {features.map(({ icon: Icon, text }) => (
                    <li key={text}>
                      <Icon size={18} />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>

                <div className="packageFooter">
                  <strong>{price}</strong>
                  <button onClick={openLoginPage}>Book now</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cafeMenuSection" id="menu">
        <div className="cafeHero">
          <div className="cafeHeroText">
            <p>SIP, SIMPLE, REPEAT.</p>
            <h2>Our Cafe Menu</h2>
            <span>
              Handcrafted drinks made with love,
              <br />
              perfect for every moment.
            </span>
          </div>

          <div className="cafeHeroImage">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1500&q=90"
              alt="Cafe coffee"
            />
          </div>
        </div>

        <div className="menuCardsGrid">
          {menuCards.map(({ title, icon: Icon, image, items }) => (
            <article className="menuCard" key={title}>
              <div className="menuCardTitle">
                <Icon size={34} fill="black" />
                <h3>{title}</h3>
              </div>

              <div className="menuTitleLine"></div>

              <ul className="menuItems">
                {items.map(({ name, price }) => (
                  <li key={name}>
                    <span>{name}</span>
                    <em></em>
                    <strong>{price}</strong>
                  </li>
                ))}
              </ul>

              <img className="menuCardImage" src={image} alt={title} />
            </article>
          ))}
        </div>

        <div className="menuFeatures">
          {menuFeatures.map(({ title, description, icon: Icon }) => (
            <article className="menuFeature" key={title}>
              <Icon
                size={42}
                fill={title === "Made with Love" ? "none" : "black"}
              />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="aboutSection" id="about">
        <div className="aboutTop">
          <div className="aboutImages">
            <img
              className="aboutMainImage"
              src="https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=900&q=80"
              alt="Photo studio"
            />

            <div className="aboutSmallCard">
              <Coffee size={34} fill="black" />
              <div>
                <h3>Studio + Cafe</h3>
                <p>Capture moments, then enjoy coffee.</p>
              </div>
            </div>
          </div>

          <div className="aboutContent">
            <p className="sectionSmallTitle">ABOUT US</p>

            <h2>
              A Creative Space For
              <br />
              <span>Photos & Coffee</span>
            </h2>

            <p className="aboutDescription">
              CAV Photo Studio & Cafe is a cozy creative space where meaningful
              portraits meet specialty coffee. We help customers celebrate
              memories, capture milestones, and enjoy relaxing cafe moments in
              one place.
            </p>

            <div className="aboutChecks">
              <div>
                <CheckCircle size={22} />
                <span>Professional photo studio services</span>
              </div>

              <div>
                <CheckCircle size={22} />
                <span>Comfortable cafe experience</span>
              </div>

              <div>
                <CheckCircle size={22} />
                <span>Easy booking and friendly service</span>
              </div>
            </div>

            <button className="btn brownBtn aboutBtn" onClick={openLoginPage}>
              <CalendarDays size={17} />
              Book a Session
            </button>
          </div>
        </div>

        <div className="aboutStats">
          {aboutStats.map(({ number, label }) => (
            <article className="aboutStatCard" key={label}>
              <h3>{number}</h3>
              <p>{label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contactSection" id="contact">
        <div className="contactHeader">
          <p className="sectionSmallTitle">CONTACT US</p>

          <h2>
            Let&apos;s Book Your
            <br />
            <span>Perfect Moment</span>
          </h2>

          <p>
            Have questions about photo sessions, packages, cafe menu, or
            bookings? Send us a message and we&apos;ll get back to you.
          </p>
        </div>

        <div className="contactGrid">
          <div className="contactInfo">
            {contactDetails.map(({ title, text, icon: Icon }) => (
              <article className="contactInfoCard" key={title}>
                <div className="contactIcon">
                  <Icon size={24} />
                </div>

                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}

            <div className="contactImageBox">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
                alt="Cafe interior"
              />
            </div>
          </div>

          <form className="contactForm" onSubmit={(e) => e.preventDefault()}>
            <div className="formRow">
              <div className="formGroup">
                <label>Full Name</label>
                <input type="text" placeholder="Enter your name" />
              </div>

              <div className="formGroup">
                <label>Email Address</label>
                <input type="email" placeholder="Enter your email" />
              </div>
            </div>

            <div className="formRow">
              <div className="formGroup">
                <label>Phone Number</label>
                <input type="tel" placeholder="Enter your phone number" />
              </div>

              <div className="formGroup">
                <label>Service Type</label>
                <select>
                  <option>Photo Session</option>
                  <option>Cafe Reservation</option>
                  <option>Package Inquiry</option>
                  <option>Studio Rental</option>
                </select>
              </div>
            </div>

            <div className="formGroup">
              <label>Message</label>
              <textarea placeholder="Write your message here"></textarea>
            </div>

            <button className="btn brownBtn submitBtn" type="submit">
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default App;