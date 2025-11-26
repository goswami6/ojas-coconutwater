const CertificateSection = require("../../models/Home/certificateSectionModel");

// GET certificate section (create if not exists)
exports.getCertificateSection = async (req, res) => {
  try {
    let section = await CertificateSection.findOne();

    // If no document exists → create one
    if (!section) {
      section = await CertificateSection.create({
        heading: "Certification & Trust Badges",
        subHeading: "Trusted by industry standards ensuring purity and top quality.",
        certificates: []
      });
    }

    // Convert stored DB paths → full URL
    const certificatesWithURL = (section.certificates || []).map((c) => ({
      title: c.title || "",
      image: c.image
        ? c.image.startsWith("http")
          ? c.image
          : `http://localhost:5000${c.image}`
        : ""
    }));

    return res.json({
      heading: section.heading || "",
      subHeading: section.subHeading || "",
      certificates: certificatesWithURL
    });

  } catch (err) {
    return res.status(500).json({
      message: "Error fetching certificate section",
      error: err.message
    });
  }
};



// UPDATE certificate section
exports.updateCertificateSection = async (req, res) => {
  try {
    let section = await CertificateSection.findOne();
    if (!section) section = new CertificateSection();

    section.heading = req.body.heading || section.heading;
    section.subHeading = req.body.subHeading || section.subHeading;

    if (Array.isArray(req.body.certificates)) {
      section.certificates = req.body.certificates;
    }

    section.updatedAt = Date.now();
    await section.save();

    return res.json({
      success: true,
      message: "Certificate section updated successfully",
      data: section
    });

  } catch (err) {
    return res.status(500).json({
      message: "Error updating certificate section",
      error: err.message
    });
  }
};
