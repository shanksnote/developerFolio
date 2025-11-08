import React, {useContext, useState} from "react";
import Headroom from "react-headroom";
import {motion, AnimatePresence} from "framer-motion";
import "./Header.scss";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import StyleContext from "../../contexts/StyleContext";
import {
  greeting,
  workExperiences,
  skillsSection,
  openSource,
  blogSection,
  talkSection,
  achievementSection,
  resumeSection
} from "../../portfolio";

function Header() {
  const {isDark} = useContext(StyleContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const viewExperience = workExperiences.display;
  const viewOpenSource = openSource.display;
  const viewSkills = skillsSection.display;
  const viewAchievement = achievementSection.display;
  const viewBlog = blogSection.display;
  const viewTalks = talkSection.display;
  const viewResume = resumeSection.display;

  const menuItems = [
    {condition: viewSkills, href: "#skills", label: "Skills"},
    {condition: viewExperience, href: "#experience", label: "Work Experiences"},
    {condition: viewOpenSource, href: "#opensource", label: "Open Source"},
    {condition: viewAchievement, href: "#achievements", label: "Achievements"},
    {condition: viewBlog, href: "#blogs", label: "Blogs"},
    {condition: viewTalks, href: "#talks", label: "Talks"},
    {condition: viewResume, href: "#resume", label: "Resume"},
    {condition: true, href: "#contact", label: "Contact Me"}
  ].filter(item => item.condition);

  const menuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
        staggerChildren: 0.07,
        delayChildren: 0.1
      }
    }
  };

  const menuItemVariants = {
    closed: {
      opacity: 0,
      x: 20,
      transition: {
        duration: 0.2
      }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <Headroom>
      <header className={isDark ? "dark-menu header" : "header"}>
        <motion.a 
          href="/" 
          className="logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <span className="grey-color"> &lt;</span>
          <span className="logo-name">{greeting.username}</span>
          <span className="grey-color">/&gt;</span>
        </motion.a>
        
        <input 
          className="menu-btn" 
          type="checkbox" 
          id="menu-btn" 
          checked={isMenuOpen}
          onChange={handleMenuToggle}
        />
        
        <motion.label
          className="menu-icon"
          htmlFor="menu-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.2 }}
        >
          <span className={isDark ? "navicon navicon-dark" : "navicon"}></span>
        </motion.label>

        <AnimatePresence>
          <motion.ul 
            className={isDark ? "dark-menu menu" : "menu"}
            variants={menuVariants}
            initial="closed"
            animate={isMenuOpen ? "open" : "closed"}
          >
            {menuItems.map((item, index) => (
              <motion.li 
                key={index}
                variants={menuItemVariants}
                whileHover={{ scale: 1.05, x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <a href={item.href} onClick={handleLinkClick}>
                  {item.label}
                </a>
              </motion.li>
            ))}
            <motion.li
              variants={menuItemVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
              <a>
                <ToggleSwitch />
              </a>
            </motion.li>
          </motion.ul>
        </AnimatePresence>
      </header>
    </Headroom>
  );
}
export default Header;
