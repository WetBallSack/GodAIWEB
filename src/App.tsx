import React from 'react';
import { FAQContent } from './FAQContent';
import { GameParameters } from './GameParameters';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f2ed] text-stone-800 font-sans selection:bg-stone-200">
      <header className="bg-[#f5f2ed] border-b border-stone-300/50 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center space-x-3 text-[11px] uppercase tracking-[0.15em] text-stone-500">
            <span className="font-medium text-stone-800">EZAI</span>
            <span>—</span>
            <span>Project & Guide</span>
          </div>
          <a 
            href="https://ezai.craft.me/EZProject" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[10px] uppercase tracking-[0.1em] border border-stone-300 px-4 py-2 rounded-full hover:bg-stone-800 hover:text-[#f5f2ed] transition-colors duration-300"
          >
            View Official Project
          </a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-24">
          <h2 className="text-[11px] font-sans uppercase tracking-[0.2em] text-stone-400 mb-6">Option 1: Dual-PC Setup</h2>
          <h1 className="text-5xl md:text-6xl font-serif font-light tracking-tight text-stone-900 mb-8">
            Installation Guide
          </h1>
          <div className="w-16 h-[1px] bg-stone-300 mx-auto"></div>
        </div>

        <article className="space-y-24">
          {/* Step 1 */}
          <section className="grid md:grid-cols-[120px_1fr] gap-8 items-start">
            <div className="text-6xl font-serif font-light text-stone-300">01</div>
            <div className="space-y-4 pt-4 border-t border-stone-200">
              <h3 className="text-2xl font-serif text-stone-800">Main PC Client</h3>
              <p className="text-stone-500 font-light leading-relaxed">
                Download the <a href="https://eztech.tel:444/index.php/s/aKy9wXNMwnA9oGN" target="_blank" rel="noopener noreferrer" className="text-stone-800 border-b border-stone-300 hover:border-stone-800 transition-colors">remote_client</a> on your primary computer.
              </p>
            </div>
          </section>

          {/* Step 2 */}
          <section className="grid md:grid-cols-[120px_1fr] gap-8 items-start">
            <div className="text-6xl font-serif font-light text-stone-300">02</div>
            <div className="space-y-4 pt-4 border-t border-stone-200">
              <h3 className="text-2xl font-serif text-stone-800">AI Core Program</h3>
              <p className="text-stone-500 font-light leading-relaxed">
                Download <a href="https://eztech.tel:444/index.php/s/FAfCn5wg76FRj7f" target="_blank" rel="noopener noreferrer" className="text-stone-800 border-b border-stone-300 hover:border-stone-800 transition-colors">EZAI</a> on the Secondary PC.
              </p>
              <div className="mt-6 p-6 bg-stone-100/50 border border-stone-200 rounded-sm">
                <p className="text-[11px] uppercase tracking-[0.1em] text-stone-400 mb-2">Important Note</p>
                <p className="text-stone-600 font-serif italic">For NVIDIA 10-series and AMD graphics cards, please disable the "Use NVIDIA Graphics Card" option in the AI inference settings.</p>
              </div>
            </div>
          </section>

          {/* Step 3 */}
          <section className="grid md:grid-cols-[120px_1fr] gap-8 items-start">
            <div className="text-6xl font-serif font-light text-stone-300">03</div>
            <div className="space-y-6 pt-4 border-t border-stone-200">
              <h3 className="text-2xl font-serif text-stone-800">Visual Studio Tools</h3>
              <p className="text-stone-500 font-light leading-relaxed">
                Download the required environment for Kmbox net on the Secondary PC via <a href="https://visualstudio.microsoft.com/zh-hant/downloads/" target="_blank" rel="noopener noreferrer" className="text-stone-800 border-b border-stone-300 hover:border-stone-800 transition-colors">Visual Studio Tools</a>.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgBe4aJHfaR7vjkrVgetoziSYtqmMVe5fqVnFY47tFWKqr3GRgdQEHJ32wdKTuGN2afDnbgKNYjFkUVDSJb2LuaRxS/image.jpg" alt="Step 1" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgCF5PKbd5BDEbLNQ1XQWLoGCZ9PqQAPHY4o4gdoiQjthfJgTNnLAznvxg8hYyT1SE6MxnHd9iKZgyVXVH3Euy8UUE/image.jpg" alt="Step 2" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
              </div>
            </div>
          </section>

          {/* Step 4 */}
          <section className="grid md:grid-cols-[120px_1fr] gap-8 items-start">
            <div className="text-6xl font-serif font-light text-stone-300">04</div>
            <div className="space-y-6 pt-4 border-t border-stone-200">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-serif text-stone-800">Kmbox Net Drivers</h3>
                <span className="text-[10px] uppercase tracking-[0.1em] text-stone-400 border border-stone-200 px-3 py-1 rounded-full">Secondary PC</span>
              </div>
              <p className="text-stone-500 font-light leading-relaxed">
                Download <a href="https://www.kmbox.top/wiki_doc/kmboxNet/site/tools/kmboxNetDriver.zip" target="_blank" rel="noopener noreferrer" className="text-stone-800 border-b border-stone-300 hover:border-stone-800 transition-colors">Kmbox net device drivers</a>.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgBF7tPNcS8wDRPPCsgudmLbLWQMQpZQ7izdGTuryv581U1upfoKbTdfgMMeAp8Q3GFbcjmY8W62zv2Q1jEPvWWF3Y/image.jpg" alt="Driver Step 1" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgDZ9t1ya6wEHk4eArAVuA7VdxVT2X8mzVNREvCus6QvUwzCsbqcG2pk5zYdXLy9wBZjnUjjuTNnT1MgEwRDJb4bVv/image.jpg" alt="Driver Step 2" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
              </div>
              <p className="text-stone-400 text-sm italic">A successful installation will display "Driver pre-installation successful" / "Driver installation successful".</p>
            </div>
          </section>

          {/* Step 5 */}
          <section className="grid md:grid-cols-[120px_1fr] gap-8 items-start">
            <div className="text-6xl font-serif font-light text-stone-300">05</div>
            <div className="space-y-4 pt-4 border-t border-stone-200">
              <h3 className="text-2xl font-serif text-stone-800">Hardware Connection</h3>
              <p className="text-stone-500 font-light leading-relaxed">Plug in the Kmbox net box.</p>
              <ul className="space-y-3 text-stone-600 font-light mt-4">
                <li className="flex items-start">
                  <span className="mr-3 text-stone-300">—</span>
                  <span>Looking at the back of the box, plug the network port into the Secondary PC, and the game console port into the Main PC.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-stone-300">—</span>
                  <span>Looking at the front of the box, plug your mouse into the top-right USB port. A keyboard is not required.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Step 6 */}
          <section className="grid md:grid-cols-[120px_1fr] gap-8 items-start">
            <div className="text-6xl font-serif font-light text-stone-300">06</div>
            <div className="space-y-6 pt-4 border-t border-stone-200">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-serif text-stone-800">Network Configuration</h3>
                <span className="text-[10px] uppercase tracking-[0.1em] text-stone-400 border border-stone-200 px-3 py-1 rounded-full">Secondary PC</span>
              </div>
              <p className="text-stone-500 font-light leading-relaxed">
                Set Kmbox net IP by searching for "Control Panel" in the system Start menu.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgAKnoEKXGPBCYqEZVutt5fTwcnnhqYcpGeB1VqfyMVRQV9VYb41muNbTiVNYt6ByZimGFAcvvhDQZS1cbvxhLF5aW/image.jpg" alt="Control Panel 1" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgBuocRjQzsubnxwC1EeNGTHS1RNn2QYyXqwxaX3tF3ttQ8bEA2zuiNjcj9dd5osq23JrPvMNTEpS94NyP51jpiJJi/image.jpg" alt="Control Panel 2" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgAcpW4TPpKo9QH6imqWReVC2uPXnuZpX5GMRaNxyK6AsXPo1q1zVRYwWjScX8KFAgfrdCiZuAWCFPi6XEJqfowUKF/image.jpg" alt="Control Panel 3" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzg8qdvYkDH7HyQuhTcvg1spRn4L2Px2Nmb1JLN2cubWSjucDzQVUHF5hhASbjL9iyZdpeLwtR7D8tMeJsehjvy7FBp/image.jpg" alt="Control Panel 4" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgBrnkSsPSp4UVh26vqtDNUUrqMC3Ujt6x8KALYsDCpS36qaoiFG4Wj3BxvwrVQKYEdBzMAXTRuHVp2WxXe7DRXJeA/image.jpg" alt="Control Panel 5" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgAC5xb8uMUmbrhXySW7UTevw6x4ps2uMzkZvq6dtR4Stj2oLD9RobhcPMmd4xq7VHGzFNsU5esrd5mjnz2uKf7oF2/image.jpg" alt="Control Panel 6" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
              </div>
            </div>
          </section>

          {/* Step 7 */}
          <section className="grid md:grid-cols-[120px_1fr] gap-8 items-start">
            <div className="text-6xl font-serif font-light text-stone-300">07</div>
            <div className="space-y-6 pt-4 border-t border-stone-200">
              <h3 className="text-2xl font-serif text-stone-800">Final Connection</h3>
              <p className="text-stone-500 font-light leading-relaxed">
                Double-click the AI program to connect. Both computers must be on the same local network.
              </p>
              
              <div className="space-y-8 mt-8">
                <div>
                  <p className="text-stone-800 font-medium mb-4">1. On the Main PC</p>
                  <p className="text-stone-500 font-light mb-4">Run <code className="font-mono text-[11px] bg-stone-200/50 px-2 py-1 rounded-sm">remote_client.exe</code> as administrator.</p>
                  <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgD9RQkxkSSP2aW8fkKhN15EocxndJ95gYU7SK8XnAY7JsKzsSkbao6YGcgDKLoVnPT2eE2wurcFgKnQtYMoK73WwZ/image.jpg" alt="Run remote_client.exe" className="w-full max-w-md h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                </div>

                <div>
                  <p className="text-stone-800 font-medium mb-4">2. On the Secondary PC</p>
                  <p className="text-stone-500 font-light mb-4">Run <code className="font-mono text-[11px] bg-stone-200/50 px-2 py-1 rounded-sm">EZAI.exe</code> as administrator. Remember the first IP address (usually 192.168.*.*).</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgArSZncfSznMrQuirHQUFUchmgFAFjGvbyrzGQHxMxPuXKh18ey5ZvV2KNgcSAvjfUEEUndGYj67yRmUpNsipib6N/image.jpg" alt="Run EZAI 1" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                    <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgAdv7SYoyx2JBbzbR7bEYXq3V7kERrWkzGEu8fM8kNLhjE7oQ6WwiaFimy5ANd3N4KFhkWfTKWXHYaeMbaQr36dSw/image.jpg" alt="Run EZAI 2" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                    <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgBwR41Yfk3iKoPyWVjS51cHE4KmYPTuaq4ctb57D2CoUpnd36QP39bWhQjM4PHm3TAZX2JMBnTFAiabvvGNqYp5YT/image.jpg" alt="Run EZAI 3" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                  </div>
                </div>

                <div>
                  <p className="text-stone-800 font-medium mb-4">3. Back to Main PC</p>
                  <p className="text-stone-500 font-light mb-4">Go back to the Main PC program folder and modify the configuration.</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgA9hRK5BUZx33R66z7yYz52jo8Xk4nEnKjsmvT3ocimjQ7q2Ps5FBXLeCe5wEQoPbwHBAkYUQBaVBvKZhTGz8NuBb/image.jpg" alt="Main PC Config 1" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                    <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgCV2FCy97V7DxNiQ61hVR48H41cKJNc9EnEe2tq33o1ywwZvRYMwpKEdsGcMGNgpwNNAeiFN1tfHDVzgd3HZ93jxM/image.jpg" alt="Main PC Config 2" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                    <img src="https://secure-res.craft.do/v2/2ZotBP416oGqi8M9hTaqRfhkwphDo9xGTLkGLcWRyLG2pv54NL1P9N6pVg6ri8GGn1GJMxjNbK9BLBJM23xE731TfktenyhVAdW8TbhcPVrkoKjjfBPK2WRJFQ1XSsgCcCKjaYsmsoXR9k58zkuuKEKzgAHthpdHvKHhr9VExhzw8rvqyujP9mbSEBf3RHSkSdGGsMLDxDiQeHe5JEdrAAfH1pNJE1PnL15KZWGfHXDVHKJqY/image.jpg" alt="Main PC Config 3" className="w-full h-auto object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 border border-stone-200 bg-stone-100/30 text-center">
                <p className="text-stone-800 font-serif text-xl mb-4">Finalizing Setup</p>
                <p className="text-stone-500 font-light mb-6">Turn off the firewall on both PCs. Re-run remote_client.exe as administrator. Fill in the license key in the EZAI program on the Secondary PC, select your game, and click Start.</p>
                <a href="https://ezai.craft.me/EZProject" target="_blank" rel="noopener noreferrer" className="inline-block text-[11px] uppercase tracking-[0.15em] text-stone-800 border-b border-stone-800 pb-1 hover:text-stone-500 hover:border-stone-500 transition-colors">
                  View Game Parameters
                </a>
              </div>
            </div>
          </section>
        </article>

        <div className="mt-32">
          <GameParameters />
          <FAQContent />
        </div>
      </main>
    </div>
  );
}
