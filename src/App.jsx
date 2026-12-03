import Content from "./components/Content";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Product from "./components/Product";

import bossDs1Image from "./assets/images/boss-ds1.jpg";
import bossFz1Image from "./assets/images/boss-fz1.jpg";
import boosSd1Image from "./assets/images/boss-sd1.jpg";
import ehxFreezeImage from "./assets/images/ehx-freeze.jpg";
import mxrDistortionPlusImage from "./assets/images/mxr-distortion-plus.jpg";
import mxrDookieImage from "./assets/images/mxr-dookie.jpg";

function App() {
  return (
    <div>
      <Header />
      <Content>
        <Product
          image={bossDs1Image}
          alt="Pédale de distorsion Boss DS-1 au boîtier orange"
          title="Boss DS-1 Distortion"
          description="Boîtier décapé et repeint, jack et interrupteur remplacés."
          price={85}
        />
        <Product
          image={bossFz1Image}
          alt="Pédale de fuzz Boss FZ-1"
          title="Boss FZ-1 Fuzz"
          description="Circuit nettoyé, potentiomètres neufs."
          price={120}
        />
        <Product
          image={boosSd1Image}
          alt="Pédale d'overdrive Boss SD-1 Super Overdrive"
          title="Boss SD-1 Super Overdrive"
          description="Condensateurs remplacés et contacts nettoyés."
          price={90}
        />
        <Product
          image={ehxFreezeImage}
          alt="Pédale de sustain Electro-Harmonix Freeze"
          title="EHX Freeze"
          description="Pédale de sustain infini remise à neuf, boutons et interrupteur changés."
          price={110}
        />
        <Product
          image={mxrDistortionPlusImage}
          alt="Pédale MXR Distortion+"
          title="MXR Distortion+"
          description="Boîtier poli, composants testés, boite d'alimentation remplacée."
          price={95}
        />
        <Product
          image={mxrDookieImage}
          alt="Pédale MXR Dookie Drive"
          title="MXR Dookie Drive"
          description="Restauration complète du boîtier et ajustement du gain et du volume."
          price={140}
        />
      </Content>
      <Footer />
    </div>
  );
}

export default App;