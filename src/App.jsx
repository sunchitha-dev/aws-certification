import Navbar from './components/Navbar';
import DashboardHeader from './components/DashboardHeader';
import PathwaysGrid from './components/PathwaysGrid';
import CertificationRoadmap from './components/CertificationRoadmap';
import Footer from './components/Footer';

function App() {
  const studentName = "Alex Mercer";

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <DashboardHeader studentName={studentName} />
        <PathwaysGrid />
        <CertificationRoadmap />
      </main>
      <Footer />
    </>
  );
}

export default App;
