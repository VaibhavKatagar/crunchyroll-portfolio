import React from 'react';
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaJava, FaPython, FaGitAlt, FaNetworkWired } from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiPostgresql, SiOracle, SiC } from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="section-title">Skills</h2>

      <div className="skill-block">
        <h3>Frontend</h3>
        <div className="skill-list">
          <div className="skill-item"><FaHtml5 /> HTML</div>
          <div className="skill-item"><FaCss3Alt /> CSS</div>
          <div className="skill-item"><FaJsSquare /> JavaScript</div>
          <div className="skill-item"><FaReact /> React</div>
        </div>
      </div>

      <div className="skill-block">
        <h3>Backend</h3>
        <div className="skill-list">
          <div className="skill-item"><FaJava /> Java</div>
          <div className="skill-item"><SiSpringboot /> Spring Boot</div>
          <div className="skill-item"><FaNetworkWired /> REST APIs</div>
          <div className="skill-item"><FaPython /> Python</div>
        </div>
      </div>

      <div className="skill-block">
        <h3>Database & Tools</h3>
        <div className="skill-list">
          <div className="skill-item"><SiMysql /> MySQL</div>
          <div className="skill-item"><SiPostgresql /> SQL</div>
          <div className="skill-item"><FaGitAlt /> Git</div>
          <div className="skill-item"><VscCode /> VS Code</div>
          <div className="skill-item"><SiOracle /> Oracle</div>
        </div>
      </div>

      <div className="skill-block">
        <h3>Other</h3>
        <div className="skill-list">
          <div className="skill-item"><SiC /> C</div>
          <div className="skill-item"><FaNetworkWired /> Computer Networks</div>
        </div>
      </div>
    </section>
  );
}
