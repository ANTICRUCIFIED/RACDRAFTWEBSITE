import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CDSCOManufacturing from './pages/CDSCOManufacturing';
import CDSCOImport from './pages/CDSCOImport';
import CDSCOLoan from './pages/CDSCOLoan';
import CDSCOTest from './pages/CDSCOTest';
import CDSCOClinical from './pages/CDSCOClinical';
import USFDA510k from './pages/USFDA510k';
import USFDAPMA from './pages/USFDAPMA';
import USFDADeNovo from './pages/USFDADeNovo';
import EUMDR from './pages/EUMDR';
import Anvisa from './pages/Anvisa';
import RDSaMD from './pages/RDSaMD';
import About from './pages/About';
import Expertise from './pages/Expertise';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import Services from './pages/Services';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/expertise" element={<Expertise />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/cdsco-manufacturing-license" element={<CDSCOManufacturing />} />
          <Route path="/services/cdsco-import-license" element={<CDSCOImport />} />
          <Route path="/services/cdsco-loan-license" element={<CDSCOLoan />} />
          <Route path="/services/cdsco-test-license" element={<CDSCOTest />} />
          <Route path="/services/cdsco-clinical-investigation" element={<CDSCOClinical />} />
          <Route path="/services/usfda-510k-submission" element={<USFDA510k />} />
          <Route path="/services/usfda-pma-submission" element={<USFDAPMA />} />
          <Route path="/services/usfda-deno-classification" element={<USFDADeNovo />} />
          <Route path="/services/eu-mdr-compliance" element={<EUMDR />} />
          <Route path="/services/anvisa-brazil-approval" element={<Anvisa />} />
          <Route path="/services/rd-and-samd" element={<RDSaMD />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
