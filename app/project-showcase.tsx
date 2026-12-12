"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ShowcaseLabels } from "./portfolio-copy";
import type { Project } from "./portfolio-data";

export function ProjectShowcase({ project, labels }: { project: Project; labels: ShowcaseLabels }) {
  const [engineering, setEngineering] = useState(false);
  const [frame, setFrame] = useState(0);
  const [opened, setOpened] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const image = project.images[frame];

  return (
    <div className="showcase">
      <div className="showcase-toolbar">
        <span className="frame-label"><span className="record-dot" /> <bdi>{project.name}</bdi></span>
        <div className="switch" role="group" aria-label={`${labels.view} · ${project.name}`}>
          <button type="button" aria-pressed={!engineering} onClick={() => setEngineering(false)}>{labels.product}</button>
          <button type="button" aria-pressed={engineering} onClick={() => setEngineering(true)}>{labels.engineering}</button>
        </div>
      </div>
      {engineering ? (
        <div className="system-view">
          {project.system.map((node) => (
            <div className="system-node" key={node.title}>
              <h4>{node.title}</h4>
              <p>{node.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <button type="button" className="preview" onClick={() => {
          setOpened(true);
          dialog.current?.showModal();
        }} aria-label={`${labels.enlarge} · ${project.name} · ${image.label}`}>
          <Image key={image.src} src={image.src} alt={image.alt} fill unoptimized />
          <span aria-hidden="true" className="expand diagonal-arrow">↗</span>
        </button>
      )}
      <div className="showcase-caption">
        {engineering ? <span>{labels.architecture}</span> :
          <div className="frames" role="group" aria-label={`${labels.screenshots} · ${project.name}`}>
            {project.images.length === 1 ? <span>{image.label}</span> : project.images.map((item, index) => (
              <button type="button" key={item.src} aria-pressed={frame === index} onClick={() => setFrame(index)}>{item.label}</button>
            ))}
          </div>
        }
        <a href={project.url} target="_blank" rel="noreferrer">{labels.live} <span aria-hidden="true" className="diagonal-arrow">↗</span></a>
      </div>
      <dialog ref={dialog} className="lightbox" aria-label={`${project.name} · ${image.label}`} onClose={() => setOpened(false)}>
        <form method="dialog"><button type="submit" autoFocus>{labels.close} <span aria-hidden="true">×</span></button></form>
        {opened && <Image src={image.src} alt={image.alt} width={1600} height={900} unoptimized />}
      </dialog>
    </div>
  );
}
