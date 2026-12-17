import type { Track } from "./projects";

export const personalInfo = {
  name: "Xicheng Yang",
  handle: "wwwkki",
  portrait: "/profile/xicheng-yang.jpg",
  resume: "/profile/xicheng-yang-resume-zh.pdf",
  title: "Communication Engineering Student",
  bio: "I study Communication Engineering at Sichuan University. I build real-time systems that turn sensor data into drone position estimates, robot tracking updates and gas concentration measurements.",
  social: {
    github: "https://github.com/wwwkki",
    linkedin: "https://linkedin.com/in/wwwkki",
    twitter: "https://twitter.com/wwwkki",
    email: "wwwkki123@163.com",
  },
  location: "China",
  education: [
    {
      degree: "Bachelor’s in Communication Engineering",
      school: "Sichuan University",
      period: "Sep 2023 – Jun 2027 (expected)",
      grades: "GPA 3.81/4.0 · Required course average 90.09/100",
      languages: "IELTS 7.5 · CET-6 621 · CET-4 672",
    },
  ],
  experience: [
    {
      id: "networks",
      role: "Communications Engineering Intern",
      company: "Sichuan Zhunda Information Technology Co., Ltd.",
      period: "Jul 2026",
      description: [
        "Configured campus networks using VLANs, STP, OSPF, access control lists and wireless LANs.",
        "Set up virtualized networking, compute and storage environments and deployed Docker containers.",
        "Analyzed coverage and interference during 5G drive tests and call quality tests.",
      ],
    },
  ],
};

export const resumeProjects = [
  {
    id: "gas-sensing",
    title: "Dual-mode trace gas detection",
    period: "Sep 2025 – Jan 2026",
    contribution: "I designed the FPGA and ARM signal processing pipeline for a TDLAS-PAS gas detector, from multichannel sampling and digital filtering to concentration estimation. I presented the design at the regional and national finals. Our team won a national second prize in the 2026 optical engineering competition.",
  },
  {
    id: "odometry",
    title: "LiDAR–inertial odometry for drones",
    period: "Sep 2025 – Jan 2026",
    contribution: "I built a MAVROS node to synchronize timestamps and align coordinate frames between a Livox Mid-360 and a Pixhawk 6 flight controller. The Point-LIO system streamed pose and covariance data to QGroundControl with under 50 ms of end-to-end latency.",
  },
  {
    id: "tracking",
    title: "Real-time robot vision",
    period: "Sep 2025 – Jan 2026",
    contribution: "I calibrated the camera in ROS 2 Humble to a reprojection error below 0.1 pixels. I tuned the detection thresholds and Kalman filter to reduce tracking jitter. In testing, recognition accuracy reached at least 96% and processing took under 30 ms per frame.",
  },
  {
    id: "medical-imaging",
    title: "Multimodal medical imaging",
    period: "Sep 2025 – Apr 2026",
    contribution: "I used cross-modal attention to align photoacoustic images, pathology slides and clinical records. Feature matching accuracy reached at least 92%. I integrated the fusion model with federated learning and used Grad-CAM and LIME to visualize which inputs influenced each prediction.",
  },
] as const;

type ExperienceId = (typeof resumeProjects)[number]["id"] | "networks";

export const roleExperience: Record<Track["slug"], ExperienceId> = {
  robotics: "odometry",
  vision: "tracking",
  ai: "medical-imaging",
  software: "odometry",
  embedded: "gas-sensing",
  communications: "networks",
};
