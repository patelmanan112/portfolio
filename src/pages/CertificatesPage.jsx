import { Helmet } from 'react-helmet';
import Topbar from '../components/Topbar';
import CertificatesBand from '../components/CertificatesBand';
import ContactBand from '../components/ContactBand';
import SiteFooter from '../components/SiteFooter';

const CertificatesPage = () => {
  return (
    <>
      <Helmet>
        <title>Certificates &amp; Awards | Manan Patel</title>
        <meta
          name="description"
          content="Browse all hackathon awards and verified technical certifications earned by Manan Patel."
        />
      </Helmet>

      <Topbar tone="red" />

      <div className="hoarding-shell">
        <CertificatesBand isPageHeader />
        <ContactBand />
        <SiteFooter />
      </div>
    </>
  );
};

export default CertificatesPage;
