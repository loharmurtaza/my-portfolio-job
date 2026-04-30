import React from 'react';
import {
  FaHospital,
  FaRobot,
  FaGavel,
  FaBrain,
  FaEye,
  FaMicroscope,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaArrowRight,
  FaMapMarkerAlt,
  FaBriefcase,
  FaCalendarAlt,
  FaCode,
  FaLightbulb,
  FaCheckCircle,
  FaOrcid,
} from 'react-icons/fa';

import {
  SiDjango,
  SiPostgresql,
  SiDocker,
  SiPython,
  SiOpencv,
} from 'react-icons/si';

interface IconMap {
  [key: string]: React.ReactNode;
}

export const iconMap: IconMap = {
  // Project icons
  FaHospital: <FaHospital className="w-7 h-7" />,
  FaRobot: <FaRobot className="w-7 h-7" />,
  FaGavel: <FaGavel className="w-7 h-7" />,
  FaBrain: <FaBrain className="w-7 h-7" />,
  FaEye: <FaEye className="w-7 h-7" />,
  FaMicroscope: <FaMicroscope className="w-7 h-7" />,

  // Skill icons
  SiDjango: <SiDjango className="w-5 h-5 mb-2" />,
  SiPostgresql: <SiPostgresql className="w-5 h-5 mb-2" />,
  SiDocker: <SiDocker className="w-5 h-5 mb-2" />,
  SiPython: <SiPython className="w-5 h-5 mb-2" />,
  SiOpencv: <SiOpencv className="w-5 h-5 mb-2" />,

  // Social icons
  FaGithub: <FaGithub className="w-5 h-5" />,
  FaLinkedin: <FaLinkedin className="w-5 h-5" />,
  FaTwitter: <FaTwitter className="w-5 h-5" />,
  FaEnvelope: <FaEnvelope className="w-5 h-5" />,
  FaOrcid: <FaOrcid className="w-5 h-5" />,

  // UI icons
  FaArrowRight: <FaArrowRight className="w-4 h-4" />,
  FaMapMarkerAlt: <FaMapMarkerAlt className="w-4 h-4" />,
  FaBriefcase: <FaBriefcase className="w-4 h-4" />,
  FaCalendarAlt: <FaCalendarAlt className="w-4 h-4" />,
  FaCode: <FaCode className="w-4 h-4" />,
  FaLightbulb: <FaLightbulb className="w-4 h-4" />,
  FaCheckCircle: <FaCheckCircle className="w-4 h-4" />,
};

export const getIcon = (iconName: string) => {
  return iconMap[iconName] || null;
};
