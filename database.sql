-- Security Pro Database Schema
-- Created for Next.js Security Company Website

-- Create Database
CREATE DATABASE IF NOT EXISTS security_pro;
USE security_pro;

-- Services Table
CREATE TABLE IF NOT EXISTS services (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(100) NOT NULL,
  icon VARCHAR(10) NOT NULL,
  description TEXT NOT NULL,
  detailed_description TEXT,
  price DECIMAL(10, 2),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Gallery/Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(150) NOT NULL,
  icon VARCHAR(10) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(50),
  client_name VARCHAR(100),
  completion_date DATE,
  image_url VARCHAR(255),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  company VARCHAR(100),
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'replied') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- About Information Table
CREATE TABLE IF NOT EXISTS about_info (
  id INT PRIMARY KEY AUTO_INCREMENT,
  section VARCHAR(50) NOT NULL,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  order_num INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Team Members Table
CREATE TABLE IF NOT EXISTS team_members (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  position VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(20),
  bio TEXT,
  image_url VARCHAR(255),
  certification VARCHAR(255),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Page Settings Table
CREATE TABLE IF NOT EXISTS page_settings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  page_name VARCHAR(50) NOT NULL UNIQUE,
  meta_title VARCHAR(255),
  meta_description TEXT,
  meta_keywords VARCHAR(255),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Slider Images Table
CREATE TABLE IF NOT EXISTS slider_images (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  subtitle VARCHAR(255),
  color_gradient VARCHAR(255),
  icon VARCHAR(10),
  order_num INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Admin Login Table
CREATE TABLE IF NOT EXISTS admin_users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO admin_users (username, password)
SELECT 'admin', 'Admin@123'
WHERE NOT EXISTS (
  SELECT 1 FROM admin_users WHERE username = 'admin'
);

-- Insert Default Services
INSERT INTO services (title, icon, description, detailed_description, price) VALUES
('Cybersecurity Solutions', '🔐', 'Advanced protection against digital threats and cyber attacks with cutting-edge security technology', 'Comprehensive cybersecurity solutions including threat detection, malware analysis, and vulnerability management for enterprise clients.', 5000),
('Network Security', '🛡️', 'Enterprise-grade network protection with firewall, VPN, and intrusion detection systems', 'Deploy state-of-the-art network security infrastructure including firewalls, VPN solutions, and real-time intrusion detection.', 3500),
('Data Protection & Privacy', '🔒', 'Secure your sensitive information with encryption, backup, and disaster recovery solutions', 'Complete data protection strategy including encryption, secure backup systems, and disaster recovery planning.', 4000),
('Threat Detection & Response', '⚠️', 'Real-time security monitoring, threat analysis, and rapid incident response team', '24/7 threat monitoring, analysis, and rapid incident response to minimize damage and recovery time.', 6000),
('Compliance & Audit', '✅', 'Meet industry standards & regulations including ISO 27001, SOC 2, GDPR, and HIPAA', 'Full compliance assessment and implementation for ISO 27001, SOC 2, GDPR, HIPAA, and PCI-DSS standards.', 3000),
('Security Consultation', '👨‍💼', 'Expert advice and customized security strategy development for your organization', 'Expert security consultants develop customized security strategies tailored to your organization\'s unique requirements.', 2500);

-- Insert Default Projects
INSERT INTO projects (title, icon, description, category, client_name) VALUES
('Enterprise Defense', '🏢', 'Secured 5000+ employee network infrastructure', 'Enterprise', 'Global Tech Corp'),
('Financial Services', '🏦', 'Implemented PCI-DSS compliance for banking systems', 'Banking', 'National Bank Inc'),
('Healthcare Security', '🏥', 'HIPAA compliant data protection for medical records', 'Healthcare', 'Medical Solutions Ltd'),
('E-Commerce Protection', '🛒', 'Secured online transaction systems from fraud', 'Retail', 'Online Mart Inc'),
('Cloud Security', '☁️', 'Multi-cloud security infrastructure setup', 'Cloud', 'Cloud Services Pro'),
('Incident Response', '🔐', 'Rapid response and recovery from security breach', 'Incident Response', 'Tech Startup'),
('Security Analytics', '📊', 'Advanced threat intelligence platform deployment', 'Analytics', 'Data Solutions'),
('Security Training', '🎓', 'Employee security awareness training program', 'Training', 'Corporate Services'),
('Penetration Testing', '🛡️', 'Comprehensive security vulnerability assessment', 'Testing', 'Security First Inc');

-- Insert Default About Info
INSERT INTO about_info (section, title, content, order_num) VALUES
('story', 'Our Security Company', 'Founded in 2015, we have been at the forefront of cybersecurity innovation. Our team of certified security experts and ethical hackers is dedicated to protecting organizations from evolving cyber threats. With over 500+ clients worldwide, we\'ve built a reputation for delivering comprehensive security solutions and expertise.', 1),
('mission', 'Our Mission', 'To provide world-class cybersecurity solutions that protect organizations\' critical assets, ensure compliance with industry standards, and empower them to operate with confidence in an increasingly digital world.', 2),
('values', 'Our Core Values', 'Security First, Transparency, Innovation, Trust, and Excellence are the foundation of everything we do.', 3);

-- Insert Default Slider Images
INSERT INTO slider_images (title, subtitle, icon, order_num) VALUES
('Cybersecurity Solutions', 'Advanced Protection Against Digital Threats', '🔐', 1),
('Network Security', 'Enterprise-Grade Network Protection', '🛡️', 2),
('Data Protection & Privacy', 'Secure Your Sensitive Information', '🔒', 3),
('Threat Detection & Response', 'Real-Time Security Monitoring & Alert System', '⚠️', 4),
('Compliance & Audit', 'Meet Industry Standards & Regulations', '✅', 5),
('Security Consultation', 'Expert Advice for Your Security Strategy', '👨‍💼', 6);

-- Create Indexes for Better Performance
CREATE INDEX idx_services_active ON services(is_active);
CREATE INDEX idx_projects_active ON projects(is_active);
CREATE INDEX idx_contact_status ON contact_messages(status);
CREATE INDEX idx_about_section ON about_info(section);
