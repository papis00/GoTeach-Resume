import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, LayoutTemplate, Menu, X } from "lucide-react";
import { landingPageStyles } from "../assets/dummystyle";
import { userContext } from "../context/UserContext.jsx";
import { ProfileInfoCard } from "../components/Card.jsx";
import Modal from "../components/Modal.jsx";
import Login from "../components/Login.jsx";
import Signup from "../components/SignUp.jsx";

const LandingPage = () => {
  const { user } = useContext(userContext);
  const navigate = useNavigate();
  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("login");

  const handleCTA = () => {
    if (!user) {
        setOpenAuthModal(true);
    }
    else {
        navigate("/dashboard");
    }
  }

  return (
    <div className={landingPageStyles.container}>
      {/* Header */}
      <header className={landingPageStyles.header}>
        <div className={landingPageStyles.headerContainer}>
          <div className={landingPageStyles.logoContainer}>
            {/* <div className={landingPageStyles.logoIcon}>
              <LayoutTemplate
                className={landingPageStyles.logoIconInner}
                size={32}
              />
            </div> */}
            <span className={landingPageStyles.logoText}>GoTeach Resume</span>
          </div>

          {/* Mobile menu  */}
          <button
            className={landingPageStyles.mobileMenuButton}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className={landingPageStyles.mobileMenuIcon} size={24} />
            ) : (
              <Menu className={landingPageStyles.mobileMenuIcon} size={24} />
            )}
          </button>
          {/* Desktop navigation */}
          <div className="hidden md:flex items-center">
            {user ? (
              <ProfileInfoCard />
            ) : (
              <button
                className={landingPageStyles.desktopAuthButton}
                onClick={() => setOpenAuthModal(true)}
              >
                <div
                  className={landingPageStyles.desktopAuthButtonOverlay}
                ></div>
                <span className={landingPageStyles.desktopAuthButtonText}>
                  Commencer
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
            <div className={landingPageStyles.mobileMenu}>
                <div className={landingPageStyles.mobileMenuContainer}>
                    {user ? (
                        <div className={landingPageStyles.mobileUserInfo}>
                            <div className={landingPageStyles.mobileUserWelcome}>
                                Bienvenue
                            </div>
                            <button className={landingPageStyles.mobileDashboardButton}
                            onClick={() => {
                                navigate("/dashboard");
                                setMobileMenuOpen(false);
                            }}>
                                Tableau de bord

                            </button>
                        </div>
                    ) : (
                        <button className={landingPageStyles.mobileAuthButton}
                        onClick={() => {
                            setOpenAuthModal(true);
                            setMobileMenuOpen(false);
                        }}>
                            Commencer

                        </button>
                    )}
                </div>
            </div>
        )}
      </header>

        {/* Main Content */}
        <main className={landingPageStyles.main}>
            <section className={landingPageStyles.heroSection}>
                <div className={landingPageStyles.heroGrid}>
                    {/* Left Content */}
                    <div className={landingPageStyles.heroLeft}>
                        <div className={landingPageStyles.tagline}>
                            Créez votre CV professionnel en quelques minutes
                        </div>

                        <h1 className={landingPageStyles.heading}>
                            <span className={landingPageStyles.headingText}>Générez</span>
                            <span className={landingPageStyles.headingGradient}>Un CV</span>
                            <span className={landingPageStyles.headingText}>Professionnel</span>
                        </h1>

                        <p className={landingPageStyles.description}>
                            Créez des CV qui remportent des emplois grâce à des modèles conçus par des experts et compatibles avec les systèmes ATS, approuvés par les recruteurs, et adaptés à vos objectifs de carrière.
                        </p>
                        <div className={landingPageStyles.ctaButtons}>
                            <button className={landingPageStyles.primaryButton}
                            onClick={handleCTA}>
                                <div className={landingPageStyles.primaryButtonOverlay}></div>
                                <span className={landingPageStyles.primaryButtonContent}>
                                    Créez Votre CV
                                    <ArrowRight className={landingPageStyles.primaryButtonIcon} size={18} />
                                </span>
                            </button>

                            <button className={landingPageStyles.secondaryButton}>
                                Voir des exemples de CV
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
        {/* Modal for login and signup */}
        <Modal isOpen={openAuthModal} onClose={() => {
          setOpenAuthModal(false)
          setCurrentPage("login");
        }} >
          <div>
            {currentPage === "login" && <Login setCurrentPage={setCurrentPage} />}
            {currentPage === "signup" && <Signup setCurrentPage={setCurrentPage} />}
          </div>
        </Modal>


    </div>
  );
};

export default LandingPage;
