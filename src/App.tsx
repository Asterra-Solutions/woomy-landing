/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { PainPoints } from './components/PainPoints';
import { Features } from './components/Features';
import { Scenario } from './components/Scenario';
import { Pricing } from './components/Pricing';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F0F4F8] text-slate-900 font-sans selection:bg-blue-200 selection:text-blue-900 flex flex-col overflow-x-hidden">
      <Navbar />
      <Hero />
      <HowItWorks />
      <PainPoints />
      <Features />
      <Scenario />
      <Pricing />
      <FinalCTA />
      <Footer />
    </div>
  );
}
