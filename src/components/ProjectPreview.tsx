import ProjectPreviewCarousel from "@/components/ProjectPreviewCarousel";

type ProjectPreviewProps = {
  title: string;
  preview?: string;
  previewVideo?: string;
  previewSlides?: string[];
};

function PreviewChrome({
  domain,
  children,
}: {
  domain: string;
  children: React.ReactNode;
}) {
  return (
    <div className="project-preview-media project-preview-frame" aria-hidden="true">
      <div className="project-preview-topbar">
        <span />
        <span />
        <span />
        <b>{domain}</b>
      </div>
      <div className="project-preview-canvas">{children}</div>
    </div>
  );
}

export default function ProjectPreview({
  title,
  preview,
  previewVideo,
  previewSlides,
}: ProjectPreviewProps) {
  if (previewSlides && previewSlides.length > 0) {
    return (
      <ProjectPreviewCarousel
        title={title}
        images={previewSlides}
        fit={
          title === "Online Payment Fraud Detection" ? "contain" : "cover"
        }
      />
    );
  }

  if (previewVideo) {
    return (
      <video
        className="project-preview-media"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={preview}
        aria-label={`${title} preview clip`}
      >
        <source src={previewVideo} type="video/mp4" />
      </video>
    );
  }

  if (preview) {
    switch (title) {
      case "Avondora Travels":
        return (
          <div
            className="project-preview-media project-preview-photo"
            role="img"
            aria-label={`${title} website preview`}
            style={{ backgroundImage: "url(/projects/avondora-real.png)" }}
          />
        );
      case "Dermas Website":
        return (
          <PreviewChrome domain="dermas clinic">
            <div className="project-preview-theme project-preview-dermas" />
            <div className="project-preview-panel-grid">
              <span />
              <span />
              <span />
            </div>
            <div className="project-preview-strip" />
          </PreviewChrome>
        );
      case "Manufacturing Management App":
        return (
          <div
            className="project-preview-media project-preview-photo"
            role="img"
            aria-label={`${title} app preview`}
            style={{ backgroundImage: "url(/projects/manufacturing-dashboard.png)" }}
          />
        );
      case "Driving Management System":
        return (
          <ProjectPreviewCarousel
            title={title}
            images={[
              "/projects/driving-home.png",
              "/projects/driving-appointment.png",
              "/projects/driving-contact.png",
            ]}
            fit="cover"
          />
        );
      case "Dermas System":
        return (
          <PreviewChrome domain="dermas admin">
            <div className="project-preview-theme project-preview-admin" />
            <div className="project-preview-sidebar-layout">
              <span />
              <div>
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="project-preview-strip" />
          </PreviewChrome>
        );
      case "Cosmetics E-Commerce":
        return (
          <div
            className="project-preview-media project-preview-photo"
            role="img"
            aria-label={`${title} website preview`}
            style={{ backgroundImage: "url(/projects/cosmetics-real.png)" }}
          />
        );
      case "Online Payment Fraud Detection":
        return (
          <ProjectPreviewCarousel
            title={title}
            images={[
              "/projects/fraud-roc.png",
              "/projects/fraud-report.png",
              "/projects/fraud-metrics.png",
            ]}
          />
        );
      case "Hayaku Japan Taxi":
        return (
          <PreviewChrome domain="japan taxi">
            <div className="project-preview-theme project-preview-taxi" />
            <div className="project-preview-booking">
              <span />
              <span />
            </div>
            <div className="project-preview-strip" />
          </PreviewChrome>
        );
      case "PetHeed Animal Clinic":
        return (
          <div
            className="project-preview-media project-preview-photo"
            role="img"
            aria-label={`${title} website preview`}
            style={{ backgroundImage: "url(/projects/petheed-real.png)" }}
          />
        );
      default:
        break;
    }
  }

  return null;
}
