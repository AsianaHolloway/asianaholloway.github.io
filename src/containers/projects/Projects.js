import React, { useContext } from "react";
import "./Projects.scss";
import Button from "../../components/button/Button";
import { bigProjects, socialMediaLinks } from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Projects() {
  const { isDark } = useContext(StyleContext);

  return (
    <div className="main" id="opensource">
      <h1 className="project-title">Portfolio Projects</h1>
      <div className="repo-cards-div-main">
        {bigProjects.projects.map((project, index) => (
          <div
            key={index}
            className={`repo-card ${isDark ? "dark-card" : ""}`}
          >
            <div className="repo-name">{project.projectName}</div>
            <p className="repo-description">{project.projectDesc}</p>
            {project.footerLink &&
              project.footerLink.length > 0 &&
              project.footerLink.map((link, i) => (
                <a
                  key={i}
                  className={`project-tag ${isDark ? "dark-mode" : ""}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.name}
                </a>
              ))}
          </div>
        ))}
      </div>
      <Button
        text={"View More on GitHub"}
        className="project-button"
        href={socialMediaLinks.github}
        newTab={true}
      />
    </div>
  );
}
