// pages/About.js
import React, { useEffect, useState } from "react";
import "../styles/About.css";
import bannerImg from "../assets/img1.jpg";
import { Link } from "react-router-dom";
import { 
  //FaGraduationCap, 
  FaUniversity, 
  FaCheck, 
  FaGlobe, 
  //FaMapMarkerAlt, 
  FaChevronRight,
  FaPassport,
  FaFileAlt,
  FaUsers,
  FaLanguage,
  FaStar,
  FaArrowRight,
  //FaPhone,
  //FaEnvelope,
  //FaMapPin,
  //FaFacebookF,
  //FaTwitter,
  //FaInstagram,
  //FaLinkedinIn,
  FaClock,
  FaUserTie,
  FaHandshake,
  FaMoneyBillWave,
  FaBook,
  FaBriefcase,
  FaUmbrellaBeach
} from "react-icons/fa";

const About = () => {
  const [activeCountry, setActiveCountry] = useState("uk");
  const [activeCategory, setActiveCategory] = useState("all");
  
  useEffect(() => {
    // Scroll animation effect
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const countries = {
    uk: {
      name: "United Kingdom",
      description: "Vivamus ac ultricies ex. Donec lacinia lacus libero, sed feugiat diam. Excellent education system and post-study work opportunities.",
      flag: "🇬🇧",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      universities: "120+ Top Universities",
      visaSuccess: "98% Success Rate",
      categories: ["education", "business", "tourist"]
    },
    bahamas: {
      name: "Bahamas",
      description: "Vivamus ac ultricies ex. Donec lacinia lacus libero, bed feugiat diam. Tropical paradise with investment opportunities.",
      flag: "🇧🇸",
      image: "https://images.unsplash.com/photo-1536304993881-ff6e9eea4e16?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      universities: "Premium Education",
      visaSuccess: "95% Success Rate",
      categories: ["tourist", "business"]
    },
    canada: {
      name: "Canada",
      description: "Vivamus ac ultricies ex. Donec lacinia lacus libero, sed feugiat diam. World-class education and permanent residency pathways.",
      flag: "🇨🇦",
      image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      universities: "90+ Top Universities",
      visaSuccess: "96% Success Rate",
      categories: ["education", "immigration", "business"]
    },
    brazil: {
      name: "Brazil",
      description: "Vivamus ac ultricies ex. Donec lacinia lacus libero, bed feugiat diam. Rich culture and growing educational opportunities.",
      flag: "🇧🇷",
      image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      universities: "Quality Education",
      visaSuccess: "92% Success Rate",
      categories: ["education", "tourist"]
    },
    australia: {
      name: "Australia",
      description: "Vivamus ac ultricies ex. Donec lacinia lacus libero, sed feugiat diam. World-class universities and quality of life.",
      flag: "🇦🇺",
      image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      universities: "80+ Top Universities",
      visaSuccess: "94% Success Rate",
      categories: ["education", "immigration"]
    },
    usa: {
      name: "United States",
      description: "Vivamus ac ultricies ex. Donec lacinia lacus libero, sed feugiat diam. Leading destination for higher education and career opportunities.",
      flag: "🇺🇸",
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      universities: "200+ Top Universities",
      visaSuccess: "90% Success Rate",
      categories: ["education", "business", "immigration"]
    },
    germany: {
      name: "Germany",
      description: "Vivamus ac ultricies ex. Donec lacinia lacus libero, bed feugiat diam. Tuition-free education and strong economy.",
      flag: "🇩🇪",
      image: "https://images.unsplash.com/photo-1566324927363-0b85d8d74595?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      universities: "100+ Top Universities",
      visaSuccess: "97% Success Rate",
      categories: ["education", "business"]
    },
    france: {
      name: "France",
      description: "Vivamus ac ultricies ex. Donec lacinia lacus libero, bed feugiat diam. Rich culture and affordable education system.",
      flag: "🇫🇷",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      universities: "70+ Top Universities",
      visaSuccess: "93% Success Rate",
      categories: ["education", "tourist"]
    }
  };

  const categories = [
    { id: "education", name: "Education", icon: <FaBook /> },
    { id: "immigration", name: "Immigration", icon: <FaUsers /> },
    { id: "business", name: "Business", icon: <FaBriefcase /> },
    { id: "tourist", name: "Tourist", icon: <FaUmbrellaBeach /> }
  ];

  const services = [
    {
      icon: <FaFileAlt />,
      title: "Visa",
      description: "Sed gravida nisl a porta tincidunt. Integer aliquam nisi sit amet."
    },
    {
      icon: <FaPassport />,
      title: "Passport",
      description: "Sed gravida nisl a porta tincidunt. Integer aliquam nisi sat amet."
    },
    {
      icon: <FaUsers />,
      title: "Immigration",
      description: "Sed gravida nisl a porta tincidunt. Integer aliquam nisi sit amet."
    },
    {
      icon: <FaLanguage />,
      title: "Translation",
      description: "Sed gravida nisl a porta tincidunt. Integer aliquam nisi sat amet."
    }
  ];

  const whyChooseUsFeatures = [
    {
      icon: <FaUserTie />,
      title: "Direct Interviews",
      description: "Where did this incorrect belief that everyone dislikes praising happiness come from?"
    },
    {
      icon: <FaClock />,
      title: "Faster Processing",
      description: "Where did this incorrect belief that everyone dislikes praising happiness come from?"
    },
    {
      icon: <FaHandshake />,
      title: "Visa Assistance",
      description: "Where did this incorrect belief that everyone dislikes praising happiness come from?"
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Cost-Effective",
      description: "Where did this incorrect belief that everyone dislikes praising happiness come from?"
    }
  ];

  const filteredCountries = activeCategory === "all" 
    ? Object.keys(countries).slice(0, 4) // Show first 4 countries for "all"
    : Object.keys(countries).filter(countryCode => 
        countries[countryCode].categories.includes(activeCategory)
      );

  return (
    <section className="about-page">
      {/* Header Banner */}
      <div
        className="about-banner"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${bannerImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          height: "500px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div style={{
          textAlign: "center",
          color: "#fff",
          width: "100%",
          padding: "0 20px",
        }}>
          
          {/* Main Title */}
          <h1 style={{
            fontSize: "64px",
            fontWeight: "800",
            color: "#fff",
            margin: "0 0 40px 0",
            fontFamily: "'Montserrat', sans-serif",
            letterSpacing: "2px",
            textShadow: "2px 2px 8px rgba(0, 0, 0, 0.5)",
          }}>
            About Us
          </h1>

          {/* Breadcrumb Navigation */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            background: "rgba(255, 255, 255, 0.95)",
            borderRadius: "30px",
            padding: "10px 25px",
            boxShadow: "0 5px 20px rgba(0, 0, 0, 0.2)",
          }}>
            <Link 
              to="/" 
              style={{
                color: "#333",
                textDecoration: "none",
                fontFamily: "'Segoe UI', sans-serif",
                fontSize: "15px",
                fontWeight: "600",
                padding: "8px 20px",
                borderRadius: "25px",
                transition: "all 0.3s ease",
              }}
              className="breadcrumb-link"
            >
              Home
            </Link>
            
            <div style={{
              margin: "0 12px",
              color: "#666",
              fontSize: "18px",
              fontWeight: "300",
            }}>
              <FaChevronRight />
            </div>
            
            <div style={{
              color: "#2c5282",
              fontFamily: "'Segoe UI', sans-serif",
              fontSize: "15px",
              fontWeight: "700",
              padding: "8px 20px",
              backgroundColor: "#f0f8ff",
              borderRadius: "25px",
              border: "2px solid #2c5282",
            }}>
              About Us
            </div>
          </div>
        </div>
      </div>

      {/* Who We Are Section */}
      <div className="who-we-are-section animate-on-scroll" style={{
        padding: "100px 20px",
        backgroundColor: "#fff",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}>
          <div className="content-wrapper" style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}>
            
            {/* Left Column - Text Content */}
            <div className="text-content">
              {/* Section Title */}
              <div style={{
                marginBottom: "30px",
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "15px",
                }}>
                  <div style={{
                    width: "40px",
                    height: "3px",
                    backgroundColor: "#2c5282",
                    borderRadius: "2px",
                  }}></div>
                  <h2 style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#2c5282",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                    margin: 0,
                  }}>
                    <FaGlobe style={{ marginRight: "8px" }} />
                    WHO WE ARE?
                  </h2>
                </div>
                
                <h3 style={{
                  fontSize: "36px",
                  fontWeight: "700",
                  color: "#1a365d",
                  margin: "0 0 20px 0",
                  fontFamily: "'Montserrat', sans-serif",
                  lineHeight: "1.3",
                }}>
                  Leading firm for immigration services.
                </h3>
              </div>
              
              {/* Main Description */}
              <div style={{
                backgroundColor: "#f8f9fa",
                padding: "30px",
                borderRadius: "15px",
                marginBottom: "30px",
                borderLeft: "5px solid #2c5282",
              }}>
                <p style={{
                  fontSize: "17px",
                  lineHeight: "1.8",
                  color: "#555",
                  margin: 0,
                }}>
                  Sed gravida nisl a porta tincidunt. Integer aliquam nisi suscipit magna suscipit, 
                  fermentum mattis erat rutrum. Porta semper lacus cursus.
                </p>
              </div>
              
              {/* Services Points */}
              <div className="services-points" style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}>
                {/* Point 1 */}
                <div className="service-point" style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "15px",
                  padding: "20px",
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                  boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
                  border: "1px solid #e9ecef",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(10px)";
                  e.currentTarget.style.boxShadow = "0 5px 15px rgba(44, 82, 130, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                  e.currentTarget.style.boxShadow = "0 3px 10px rgba(0,0,0,0.05)";
                }}
                >
                  <div style={{
                    width: "24px",
                    height: "24px",
                    backgroundColor: "#d1fae5",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <FaCheck style={{ fontSize: "12px", color: "#10b981" }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{
                      fontSize: "18px",
                      fontWeight: "600",
                      color: "#1a365d",
                      margin: "0 0 5px 0",
                    }}>
                      Overseas education and study visa consultants.
                    </h4>
                  </div>
                </div>
                
                {/* Point 2 */}
                <div className="service-point" style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "15px",
                  padding: "20px",
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                  boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
                  border: "1px solid #e9ecef",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(10px)";
                  e.currentTarget.style.boxShadow = "0 5px 15px rgba(44, 82, 130, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                  e.currentTarget.style.boxShadow = "0 3px 10px rgba(0,0,0,0.05)";
                }}
                >
                  <div style={{
                    width: "24px",
                    height: "24px",
                    backgroundColor: "#d1fae5",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <FaCheck style={{ fontSize: "12px", color: "#10b981" }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{
                      fontSize: "18px",
                      fontWeight: "600",
                      color: "#1a365d",
                      margin: "0 0 5px 0",
                    }}>
                      Top-ranked universities guarantee admissions.
                    </h4>
                  </div>
                </div>
                
                {/* More Details Button */}
                <div style={{
                  marginTop: "10px",
                }}>
                  <button style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    backgroundColor: "transparent",
                    border: "none",
                    color: "#2c5282",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    padding: "10px 0",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.gap = "12px";
                    e.target.style.color = "#1a365d";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.gap = "8px";
                    e.target.style.color = "#2c5282";
                  }}
                  >
                    More Details
                    <FaArrowRight style={{ fontSize: "14px" }} />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Right Column - Image */}
            <div className="image-column" style={{
              position: "relative",
            }}>
              <div style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "20px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                height: "500px",
              }}>
                <img 
                  src="https://images.unsplash.com/photo-1551135049-8a33b2c66d8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Immigration Services" 
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.6s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "scale(1.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "scale(1)";
                  }}
                />
                {/* Enquiries Badge */}
                <div style={{
                  position: "absolute",
                  bottom: "30px",
                  right: "30px",
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  padding: "20px 25px",
                  borderRadius: "15px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}>
                  <div style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#666",
                    marginBottom: "5px",
                  }}>
                    ENQUIRIES
                  </div>
                  <div style={{
                    fontSize: "22px",
                    fontWeight: "700",
                    color: "#2c5282",
                    fontFamily: "'Montserrat', sans-serif",
                  }}>
                    +1-888-456-78-901
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section - Visa, Passport, Immigration, Translation */}
      <div className="services-section animate-on-scroll" style={{
        padding: "100px 20px",
        backgroundColor: "#1a365d",
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "30px",
          }}>
            {/* Visa Card */}
            <div style={{
              backgroundColor: "#fff",
              padding: "40px 30px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 15px 40px rgba(44, 82, 130, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
            }}
            >
              <div style={{
                width: "80px",
                height: "80px",
                backgroundColor: "#e6f7ff",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 25px",
              }}>
                <FaFileAlt style={{ fontSize: "32px", color: "#2c5282" }} />
              </div>
              <h3 style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#1a365d",
                marginBottom: "15px",
                fontFamily: "'Montserrat', sans-serif",
              }}>
                Visa
              </h3>
              <p style={{
                fontSize: "15px",
                color: "#666",
                lineHeight: "1.6",
              }}>
                Sed gravida nisl a porta tincidunt. Integer aliquam nisi sit amet.
              </p>
            </div>
            
            {/* Passport Card */}
            <div style={{
              backgroundColor: "#fff",
              padding: "40px 30px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 15px 40px rgba(44, 82, 130, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
            }}
            >
              <div style={{
                width: "80px",
                height: "80px",
                backgroundColor: "#f0f9ff",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 25px",
              }}>
                <FaPassport style={{ fontSize: "32px", color: "#2c5282" }} />
              </div>
              <h3 style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#1a365d",
                marginBottom: "15px",
                fontFamily: "'Montserrat', sans-serif",
              }}>
                Passport
              </h3>
              <p style={{
                fontSize: "15px",
                color: "#666",
                lineHeight: "1.6",
              }}>
                Sed gravida nisl a porta tincidunt. Integer aliquam nisi sat amet.
              </p>
            </div>
            
            {/* Immigration Card */}
            <div style={{
              backgroundColor: "#fff",
              padding: "40px 30px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 15px 40px rgba(44, 82, 130, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
            }}
            >
              <div style={{
                width: "80px",
                height: "80px",
                backgroundColor: "#e6f7ff",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 25px",
              }}>
                <FaUsers style={{ fontSize: "32px", color: "#2c5282" }} />
              </div>
              <h3 style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#1a365d",
                marginBottom: "15px",
                fontFamily: "'Montserrat', sans-serif",
              }}>
                Immigration
              </h3>
              <p style={{
                fontSize: "15px",
                color: "#666",
                lineHeight: "1.6",
              }}>
                Sed gravida nisl a porta tincidunt. Integer aliquam nisi sit amet.
              </p>
            </div>
            
            {/* Translation Card */}
            <div style={{
              backgroundColor: "#fff",
              padding: "40px 30px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 15px 40px rgba(44, 82, 130, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
            }}
            >
              <div style={{
                width: "80px",
                height: "80px",
                backgroundColor: "#f0f9ff",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 25px",
              }}>
                <FaLanguage style={{ fontSize: "32px", color: "#2c5282" }} />
              </div>
              <h3 style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#1a365d",
                marginBottom: "15px",
                fontFamily: "'Montserrat', sans-serif",
              }}>
                Translation
              </h3>
              <p style={{
                fontSize: "15px",
                color: "#666",
                lineHeight: "1.6",
              }}>
                Sed gravida nisl a porta tincidunt. Integer aliquam nisi sat amet.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Countries We Offer Section with Images */}
      <div className="countries-section animate-on-scroll" style={{
        padding: "100px 20px",
        backgroundColor: "#fff",
        position: "relative",
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}>
          
          {/* Section Header */}
          <div style={{
            textAlign: "center",
            marginBottom: "60px",
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              marginBottom: "20px",
            }}>
              <FaStar style={{ color: "#fbbf24", fontSize: "20px" }} />
              <FaStar style={{ color: "#fbbf24", fontSize: "20px" }} />
              <FaStar style={{ color: "#fbbf24", fontSize: "20px" }} />
            </div>
            
            <h2 style={{
              fontSize: "36px",
              fontWeight: "800",
              color: "#1a365d",
              marginBottom: "15px",
              fontFamily: "'Montserrat', sans-serif",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}>
              COUNTRIES WE OFFER
            </h2>
            
            <p style={{
              fontSize: "18px",
              color: "#666",
              maxWidth: "700px",
              margin: "0 auto 40px",
              lineHeight: "1.7",
              fontStyle: "italic",
            }}>
              Immigration Officials approvals for foreign citizens can vary by country.
            </p>
            
            {/* Categories */}
            <div style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
              marginBottom: "50px",
            }}>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  style={{
                    backgroundColor: activeCategory === category.id ? "#2c5282" : "#f8f9fa",
                    color: activeCategory === category.id ? "#fff" : "#1a365d",
                    border: "2px solid #e9ecef",
                    padding: "12px 25px",
                    fontSize: "15px",
                    fontWeight: "600",
                    borderRadius: "30px",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                  onMouseEnter={(e) => {
                    if (activeCategory !== category.id) {
                      e.target.style.backgroundColor = "#2c5282";
                      e.target.style.color = "#fff";
                      e.target.style.borderColor = "#2c5282";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeCategory !== category.id) {
                      e.target.style.backgroundColor = "#f8f9fa";
                      e.target.style.color = "#1a365d";
                      e.target.style.borderColor = "#e9ecef";
                    }
                  }}
                >
                  <span style={{ fontSize: "16px" }}>
                    {category.icon}
                  </span>
                  {category.name}
                </button>
              ))}
              <button
                onClick={() => setActiveCategory("all")}
                style={{
                  backgroundColor: activeCategory === "all" ? "#2c5282" : "#f8f9fa",
                  color: activeCategory === "all" ? "#fff" : "#1a365d",
                  border: "2px solid #e9ecef",
                  padding: "12px 25px",
                  fontSize: "15px",
                  fontWeight: "600",
                  borderRadius: "30px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  if (activeCategory !== "all") {
                    e.target.style.backgroundColor = "#2c5282";
                    e.target.style.color = "#fff";
                    e.target.style.borderColor = "#2c5282";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeCategory !== "all") {
                    e.target.style.backgroundColor = "#f8f9fa";
                    e.target.style.color = "#1a365d";
                    e.target.style.borderColor = "#e9ecef";
                  }
                }}
              >
                All Countries
              </button>
            </div>
          </div>
          
          {/* Countries Grid with Images */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "30px",
          }}>
            {filteredCountries.map((countryCode) => {
              const country = countries[countryCode];
              return (
                <div 
                  key={countryCode}
                  className="country-card"
                  style={{
                    backgroundColor: activeCountry === countryCode ? "#f0f8ff" : "#f8f9fa",
                    borderRadius: "20px",
                    overflow: "hidden",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                    transition: "all 0.4s ease",
                    cursor: "pointer",
                    border: activeCountry === countryCode ? "3px solid #2c5282" : "1px solid #e9ecef",
                  }}
                  onClick={() => setActiveCountry(countryCode)}
                  onMouseEnter={(e) => {
                    if (activeCountry !== countryCode) {
                      e.currentTarget.style.transform = "translateY(-10px)";
                      e.currentTarget.style.boxShadow = "0 20px 40px rgba(44, 82, 130, 0.15)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeCountry !== countryCode) {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
                    }
                  }}
                >
                  {/* Country Image */}
                  <div style={{
                    position: "relative",
                    height: "200px",
                    overflow: "hidden",
                  }}>
                    <img 
                      src={country.image} 
                      alt={country.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.6s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = "scale(1.1)";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = "scale(1)";
                      }}
                    />
                    {/* Country Flag Overlay */}
                    <div style={{
                      position: "absolute",
                      top: "20px",
                      right: "20px",
                      backgroundColor: "rgba(255, 255, 255, 0.9)",
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "28px",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                    }}>
                      {country.flag}
                    </div>
                    {/* Category Tags */}
                    <div style={{
                      position: "absolute",
                      bottom: "20px",
                      left: "20px",
                      display: "flex",
                      gap: "8px",
                      flexWrap: "wrap",
                    }}>
                      {country.categories.slice(0, 2).map((cat, index) => (
                        <span 
                          key={index}
                          style={{
                            backgroundColor: "#2c5282",
                            color: "#fff",
                            padding: "6px 15px",
                            borderRadius: "20px",
                            fontSize: "12px",
                            fontWeight: "600",
                            backdropFilter: "blur(10px)",
                            border: "1px solid rgba(255,255,255,0.2)",
                          }}
                        >
                          {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Country Content */}
                  <div style={{
                    padding: "30px",
                  }}>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                      marginBottom: "20px",
                    }}>
                      <h3 style={{
                        fontSize: "24px",
                        fontWeight: "700",
                        color: "#1a365d",
                        margin: 0,
                        fontFamily: "'Montserrat', sans-serif",
                      }}>
                        {country.name}
                      </h3>
                    </div>
                    
                    <p style={{
                      fontSize: "15px",
                      color: "#666",
                      lineHeight: "1.7",
                      marginBottom: "20px",
                    }}>
                      {country.description}
                    </p>
                    
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingTop: "20px",
                      borderTop: "1px solid rgba(0,0,0,0.1)",
                    }}>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}>
                        <FaUniversity style={{ color: "#2c5282", fontSize: "18px" }} />
                        <span style={{
                          fontSize: "14px",
                          fontWeight: "600",
                          color: "#1a365d",
                        }}>
                          {country.universities}
                        </span>
                      </div>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}>
                        <FaCheck style={{ color: "#10b981", fontSize: "16px" }} />
                        <span style={{
                          fontSize: "14px",
                          fontWeight: "600",
                          color: "#1a365d",
                        }}>
                          {country.visaSuccess}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* View All Countries Button */}
          {activeCategory === "all" && (
            <div style={{
              textAlign: "center",
              marginTop: "50px",
            }}>
              <button style={{
                backgroundColor: "transparent",
                color: "#2c5282",
                border: "2px solid #2c5282",
                padding: "15px 40px",
                fontSize: "16px",
                fontWeight: "600",
                borderRadius: "30px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#2c5282";
                e.target.style.color = "#fff";
                e.target.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#2c5282";
                e.target.style.transform = "translateY(0)";
              }}
              >
                View All Countries
                <FaArrowRight />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section animate-on-scroll" style={{
        padding: "80px 20px",
        backgroundColor: "#1a365d",
        color: "#fff",
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "30px",
          textAlign: "center",
        }}>
          <div>
            <div style={{
              fontSize: "48px",
              fontWeight: "800",
              marginBottom: "10px",
              fontFamily: "'Montserrat', sans-serif",
            }}>
              15+
            </div>
            <div style={{
              fontSize: "16px",
              opacity: "0.9",
            }}>
              Years Experience
            </div>
          </div>
          
          <div>
            <div style={{
              fontSize: "48px",
              fontWeight: "800",
              marginBottom: "10px",
              fontFamily: "'Montserrat', sans-serif",
            }}>
              500+
            </div>
            <div style={{
              fontSize: "16px",
              opacity: "0.9",
            }}>
              Successful Cases
            </div>
          </div>
          
          <div>
            <div style={{
              fontSize: "48px",
              fontWeight: "800",
              marginBottom: "10px",
              fontFamily: "'Montserrat', sans-serif",
            }}>
              50+
            </div>
            <div style={{
              fontSize: "16px",
              opacity: "0.9",
            }}>
              Countries
            </div>
          </div>
          
          <div>
            <div style={{
              fontSize: "48px",
              fontWeight: "800",
              marginBottom: "10px",
              fontFamily: "'Montserrat', sans-serif",
            }}>
              98%
            </div>
            <div style={{
              fontSize: "16px",
              opacity: "0.9",
            }}>
              Success Rate
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="why-choose-us-section animate-on-scroll" style={{
        padding: "100px 20px",
        backgroundColor: "#fff",
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}>
          
          {/* Section Header */}
          <div style={{
            textAlign: "center",
            marginBottom: "60px",
          }}>
            <h2 style={{
              fontSize: "36px",
              fontWeight: "800",
              color: "#1a365d",
              marginBottom: "15px",
              fontFamily: "'Montserrat', sans-serif",
              textTransform: "uppercase",
            }}>
              WHY CHOOSE US
            </h2>
            <p style={{
              fontSize: "18px",
              color: "#666",
              maxWidth: "600px",
              margin: "0 auto",
            }}>
              Offer custom-made services that our customer needs.
            </p>
          </div>
          
          {/* Features Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "30px",
          }}>
            {whyChooseUsFeatures.map((feature, index) => (
              <div 
                key={index}
                style={{
                  backgroundColor: "#f8f9fa",
                  padding: "40px 30px",
                  borderRadius: "15px",
                  textAlign: "center",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
                  transition: "all 0.3s ease",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 20px 40px rgba(44, 82, 130, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
                }}
              >
                <div style={{
                  width: "80px",
                  height: "80px",
                  backgroundColor: "#e6f7ff",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 30px",
                  fontSize: "32px",
                  color: "#2c5282",
                }}>
                  {feature.icon}
                </div>
                <h3 style={{
                  fontSize: "22px",
                  fontWeight: "700",
                  color: "#1a365d",
                  marginBottom: "15px",
                  fontFamily: "'Montserrat', sans-serif",
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  fontSize: "15px",
                  color: "#666",
                  lineHeight: "1.7",
                }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;