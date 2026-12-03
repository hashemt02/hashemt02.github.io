const projects={
  "radar": {
    "label": "RESEARCH / LAWRENCE BERKELEY NATIONAL LABORATORY",
    "title": "Atmospheric radar research at Berkeley Lab",
    "technical": `<p class="detail-lead" id="radar-problem">At Berkeley Lab, we adapted automotive mmWave radar to measure weak atmospheric returns that can be buried in noise and ground clutter.</p>
<nav class="radar-case-map" aria-label="Radar project chapters"><a href="#radar-front-end"><span>01</span><strong>FMCW Foundations</strong></a><a href="#radar-control"><span>02</span><strong>Autonomous Control Platform</strong></a><a href="#radar-dsp"><span>03</span><strong>Data Acquisition and Processing</strong></a></nav>
<section class="radar-chapter" id="radar-front-end" tabindex="-1"><h3 class="radar-chapter-title"><span>01</span> FMCW Foundations</h3>
<p>Before my internship, I studied how FMCW radar measures range and radial velocity and what limits those measurements. I used those concepts throughout the internship to understand the weak atmospheric returns we were trying to measure and decide which AWR2944 waveform settings to test.</p><details class="radar-evidence"><summary>FMCW reference diagrams</summary><div class="radar-theory-gallery" aria-label="FMCW radar signal chain and measurement theory"><figure class="detail-figure radar-theory-chain"><a class="theory-image-link" href="assets/radar-fmcw-signal-chain.svg" target="_blank" rel="noopener" aria-label="Open the FMCW signal-chain diagram at full size"><img src="assets/radar-fmcw-signal-chain.svg" alt="FMCW transmitter: ramp generator, local oscillator, power amplifier, and TX antenna. Receiver: RX antenna, low-noise amplifier, mixer, IF stage, ADC, and DSP." width="1200" height="510" loading="lazy"><span>Open full size ↗</span></a><figcaption><b>How FMCW radar works.</b> Transmitting, receiving, and processing the radar signal.</figcaption></figure><figure class="detail-figure"><a class="theory-image-link" href="assets/radar-fmcw-mixing.webp" target="_blank" rel="noopener" aria-label="Open the FMCW beat-frequency and chirp slide at full size"><img src="assets/radar-fmcw-mixing-preview.webp" alt="Lecture slide showing signed beat-frequency equations for up and down chirps and the relationships to target range and Doppler shift." width="960" height="540" loading="lazy"><span>Open full size ↗</span></a><figcaption><b>FMCW Range and Radial Velocity Estimation.</b> Using the transmitted and received chirps to find distance and motion.</figcaption></figure><figure class="detail-figure"><a class="theory-image-link" href="assets/radar-fmcw-limits.webp" target="_blank" rel="noopener" aria-label="Open the FMCW range and velocity resolution slide at full size"><img src="assets/radar-fmcw-limits-preview.webp" alt="Lecture slide relating range resolution to bandwidth and velocity resolution to wavelength, chirp count, and chirp repetition period." width="960" height="540" loading="lazy"><span>Open full size ↗</span></a><figcaption><b>FMCW Range and Radial Velocity Limits.</b> Calculating resolution and maximum measurable range and velocity.</figcaption></figure></div></details>
</section>
<section class="radar-chapter" id="radar-control" tabindex="-1"><h3 class="radar-chapter-title"><span>02</span> Autonomous Control Platform</h3>
<div class="radar-platform-overview">
<div><p>I built an autonomous platform around a Feather, a real-time clock, and a latching relay. The Feather schedules wakeups, switches power to the Pi and radar, and can power-cycle them to recover a stalled run.</p>
<p>I wrote the Pi software to configure the radar, capture its data over a separate UART, and save the configuration and logs with each recording. We deployed ten systems at Jornada Experimental Range.</p></div>
<figure class="detail-figure radar-wide"><img src="assets/radar-integrated-1083.jpg" alt="Integrated atmospheric radar enclosure with reflector, radar board, Raspberry Pi, and control electronics" loading="lazy"><figcaption>Integrated radar, reflector, compute, control, and power distribution.</figcaption></figure></div><div class="radar-hardware-pairs">
<div class="radar-hardware-stack"><figure class="detail-figure"><div class="radar-media-frame"><img class="radar-demo-loop" src="assets/adafruit-soldering-4222.gif" alt="Wiring the Adafruit peripherals" width="510" height="680" loading="lazy"></div><figcaption>Wiring the Adafruit peripherals</figcaption></figure><figure class="detail-figure"><a class="radar-media-frame" href="assets/adafruit-raspi-stack-portrait.svg" target="_blank" rel="noopener"><img src="assets/radar-hat-stack-closeup.jpg" alt="Integrated Feather, peripherals, and Raspberry Pi assembly" loading="lazy"></a><figcaption>Adafruit and Raspberry Pi HAT stack</figcaption></figure></div>
<div class="radar-hardware-stack"><figure class="detail-figure"><div class="radar-media-frame"><img class="radar-demo-loop" src="assets/relay-demo-loop-hq.gif" alt="Relay switching prototype" width="510" height="680" loading="lazy"></div><figcaption>Relay switching prototype</figcaption></figure><figure class="detail-figure"><a class="radar-media-frame" href="assets/radar-regulated-power.jpg" target="_blank" rel="noopener"><img src="assets/radar-converters-closeup.jpg" alt="DC–DC converters that regulate the radar supply" loading="lazy"></a><figcaption>DC–DC converters</figcaption></figure></div>
</div>
<h4>Capture code and run log</h4>
<p>The Pi cycles through multiple radar configurations in each measurement window and saves each capture separately for comparison.</p>
<div class="radar-code-pair"><figure class="detail-figure"><a class="radar-media-frame" href="assets/radar-pi-code.jpg" target="_blank" rel="noopener"><img src="assets/radar-pi-code-upright.jpg" alt="Python control code for radar configuration and acquisition" loading="lazy"></a><figcaption>Radar configuration and capture code</figcaption></figure><figure class="detail-figure"><a class="radar-media-frame" href="assets/radar-run-log.jpg" target="_blank" rel="noopener"><img src="assets/radar-run-log-closeup.jpg" alt="Run log with stop command, data size, and timestamp" loading="lazy"></a><figcaption>End-of-run log</figcaption></figure></div>
</section>
<section class="radar-chapter" id="radar-dsp" tabindex="-1"><h3 class="radar-chapter-title"><span>03</span> Data Acquisition and Processing</h3>
<p>I compared waveform and DSP configurations for sensitivity and capture throughput. My Python parser decoded radar TLV packets into range–Doppler maps and paired each recording with its configuration and site metadata. We recovered target returns at about <strong>1,500 m</strong>, roughly five times the configuration baseline.</p><section class="radar-processing" aria-labelledby="radar-processing-title">
<h4 id="radar-processing-title">Radar post-processing and reflector validation</h4>
<h5 class="radar-method-heading">Peak-ranked frame averaging</h5><p>I averaged the 500 frames with the strongest peaks in a selected range–Doppler region. The return near −7 m/s stands out more clearly. The color scales differ.</p>
<div class="radar-processing-pair"><figure class="detail-figure"><figcaption><b>Single-Frame Traffic Range–Doppler Map</b></figcaption><a href="assets/radar-traffic-single-frame.jpg" target="_blank" rel="noopener"><img src="assets/radar-traffic-single-frame.jpg" alt="Single traffic frame with scattered background noise" width="1800" height="741" loading="eager"></a></figure><figure class="detail-figure"><figcaption><b>Traffic Range–Doppler Map Averaged Over 500 Peak-Ranked Frames</b></figcaption><a href="assets/radar-traffic-2p5km-top-500.jpg" target="_blank" rel="noopener"><img src="assets/radar-traffic-2p5km-top-500.jpg" alt="Averaged traffic heatmap with a clearer return near −7 m/s" width="2200" height="905" loading="eager"></a></figure></div>
<h5 class="radar-method-heading">Ripple suppression</h5><p>I averaged Doppler bins outside the near-zero band within each frame. On the resulting range–time map, I used mirror padding, a Hann window, and 2D FFT masking to suppress ripple.</p>
<div class="radar-processing-pair" aria-label="Original and filtered range–time maps from July 21, 2026 at 18:51 UTC"><figure class="detail-figure"><figcaption><b>Range–Time Power Before Ripple Suppression</b></figcaption><a href="assets/radar-range-time-original.jpg" target="_blank" rel="noopener"><img src="assets/radar-range-time-original.jpg" alt="Original range–time heatmap with persistent background ripple" width="2000" height="1256" loading="eager"></a></figure><figure class="detail-figure"><figcaption><b>Range–Time Power After 2D FFT Ripple Suppression</b></figcaption><a href="assets/radar-range-time-filtered.jpg" target="_blank" rel="noopener"><img src="assets/radar-range-time-filtered.jpg" alt="Filtered heatmap from the same recording, with brief near-range echoes still visible" width="2000" height="1256" loading="eager"></a></figure></div>
<div class="radar-reflector-result" id="radar-weak"><div><p><strong>175 m reflector test.</strong> We tested two spinning reflectors with different radar cross sections. The filtered map shows a moving return near the test distance.</p><div class="radar-reflector-evidence"><div class="reflector-animation-group" data-gif-pair><div class="reflector-animations"><figure class="detail-figure"><img src="assets/reflector-setup-still.jpg" data-gif-src="assets/reflector-setup.gif" data-still-src="assets/reflector-setup-still.jpg" alt="Outdoor spinning-corner-reflector test setup" width="319" height="568" loading="lazy"><figcaption>Outdoor reflector setup.</figcaption></figure><figure class="detail-figure"><img src="assets/reflector-display-still.jpg" data-gif-src="assets/reflector-display.gif" data-still-src="assets/reflector-display-still.jpg" alt="Range–Doppler display during the spinning-reflector experiment" width="319" height="568" loading="lazy"><figcaption>Live Range–Doppler Display During the Reflector Test.</figcaption></figure></div><button type="button" class="text-link" data-gif-toggle aria-pressed="true">Play animations</button></div></div></div><div class="radar-reflector-analysis"><figure class="detail-figure"><figcaption><b>Filtered Range–Doppler Map of the 175 m Reflector Test</b></figcaption><a href="assets/radar-reflector-filtered.jpg" target="_blank" rel="noopener"><img src="assets/radar-reflector-filtered.jpg" alt="Localized return near 175 m and −4.5 m/s" width="1800" height="608" loading="lazy"></a></figure><div class="reflector-rcs"><h5>Radar cross section of a 5 cm corner</h5><p>For an ideal conducting <strong>square trihedral</strong> with interior edge <em>a</em> = 0.05 m, aligned for peak return:</p><p class="reflector-equation">λ = c/f &nbsp; · &nbsp; σ<sub>peak</sub> ≈ 12πa<sup>4</sup>/λ<sup>2</sup></p><p>At the 79 GHz band center, λ ≈ <strong>3.795 mm</strong>, giving σ<sub>peak</sub> ≈ <strong>16.36 m² (12.14 dBsm)</strong>. Across 77–81 GHz, the estimate ranges from <strong>15.54 to 17.20 m²</strong> (11.92–12.36 dBsm).</p><p class="fine">This is a calculated peak RCS. The return varies as the reflector spins; alignment, construction, and ground reflections affect the observed response. The 175 m separation is the test distance.</p><p class="reference-line">References: <a href="https://digital.library.unt.edu/ark:/67531/metadc902372/m2/1/high_res_d/929123.pdf#page=12" target="_blank" rel="noopener">Sandia · square-trihedral model, Eq. 4 ↗</a> · <a href="https://www.ti.com/product/AWR2944" target="_blank" rel="noopener">TI AWR2944 ↗</a></p></div></div></div>
</section><h4>Radar Return Power and Hourly Rainfall at MSA Tower 3</h4><figure class="detail-figure radar-rainfall"><a href="assets/radar-precipitation-comparison.jpg" target="_blank" rel="noopener"><img src="assets/radar-precipitation-comparison.jpg" alt="Stacked plots of radar return power by range and hourly gauge precipitation on a shared UTC time axis. Stronger radar returns coincide with rain near 21:00 and 23:00 UTC." width="1800" height="1043" loading="lazy"></a><figcaption>On July 20, 2026 (00:00–23:59 UTC), stronger radar returns coincided with hourly gauge readings of about 4.3 mm at 21:00 UTC and 6.1 mm at 23:00 UTC. <a href="assets/radar-precipitation-comparison.jpg" target="_blank" rel="noopener">Open full size ↗</a></figcaption></figure>
</section>`,
    "storyTitle": "My time at LBNL",
    "story": "<p>I completed two 10-week, full-time internships at Berkeley Lab and continued as an undergraduate research assistant under Stijn Wielandt while studying at UC Berkeley.</p><div class=\"radar-experience-photos\"><figure class=\"detail-figure\"><a href=\"assets/lab-portrait.jpg?v=8651\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/lab-portrait.jpg?v=8651\" alt=\"Hashem with radar hardware at Berkeley Lab\" loading=\"lazy\"></a><figcaption>Working with the radar system during my time at Berkeley Lab.</figcaption></figure><figure class=\"detail-figure\"><a href=\"assets/outdoor-testing.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/outdoor-testing.jpg\" alt=\"Hashem operating a tripod-mounted atmospheric radar with a laptop during a nighttime outdoor test at Berkeley Lab\" loading=\"lazy\"></a><figcaption>Nighttime end-to-end radar validation on the Berkeley Lab hillside.</figcaption></figure></div><div class=\"detail-photo-pair lab-memories-gallery\"><figure class=\"detail-figure\"><a class=\"lab-group-crop\" href=\"assets/lbnl-als-visit.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/lbnl-als-visit.jpg\" alt=\"Group visit at Berkeley Lab\" loading=\"lazy\"></a><figcaption>A group visit at Berkeley Lab.</figcaption></figure><figure class=\"detail-figure\"><a href=\"assets/lbnl-director.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/lbnl-director.jpg\" alt=\"Hashem with Mike Witherell, then Berkeley Lab director, and a colleague\" loading=\"lazy\"></a><figcaption>With Mike Witherell, then director of Berkeley Lab.</figcaption></figure><figure class=\"detail-figure\"><a href=\"assets/sunset.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/sunset.jpg\" alt=\"View across the Bay Area from the laboratory\" loading=\"lazy\"></a><figcaption>A view across the bay from the lab.</figcaption></figure></div>"
  },
  "inverter": {
    "label": "POWER ELECTRONICS / JUL–AUG 2025",
    "title": "Discrete H-bridge inverter",
    "technical": `<p class="detail-lead">A breadboarded DC-to-AC inverter using IRF4905 PMOS and IRFZ44N NMOS devices, discrete BJT control, and microcontroller timing.</p>
<div class="inverter-hero-grid">
  <figure class="detail-figure detail-video inverter-demo"><video autoplay muted loop playsinline preload="metadata" poster="assets/inverter-demo-poster.jpg" aria-label="Inverter powering anti-parallel red and blue LEDs"><source src="assets/inverter-demo.mp4" type="video/mp4">Your browser does not support embedded video.</video><figcaption><span>Proof of operation: the opposing LEDs respond to opposite output polarities.</span><button class="text-link" type="button" data-video-toggle>Pause video</button></figcaption></figure>
  <figure class="detail-figure schematic-feature"><a href="assets/inverter-final-schematic.jpg" target="_blank" rel="noopener"><img src="assets/inverter-final-schematic.jpg" alt="LTspice H-bridge schematic with two NMOS driver capacitors and a 16 V supply" loading="lazy"></a><figcaption>Topology reference: two NMOS driver capacitors. This simulation screenshot uses a 16 V supply.</figcaption></figure>
</div>
<h3>Inverter testing</h3><p>The anti-parallel red and blue LEDs provide a direct polarity check: one is forward-biased for one bridge polarity and the other for the reverse polarity. This establishes a bipolar output at the load; it does not alone establish a sinusoidal waveform, RMS voltage, current capacity, or efficiency.</p>
<h3>Revised switching logic</h3><div class="detail-skills"><div><h4>High-side PMOS</h4><p>Pulling the gate toward ground makes V<sub>GS</sub> negative and turns the device on. Returning the gate to its source turns it off.</p></div><div><h4>Low-side NMOS</h4><p>A positive V<sub>GS</sub> turns the device on. The revised topology retains the two NMOS capacitor gate-driver circuits.</p></div><div><h4>Complementary leg drive</h4><p>Each leg commands the PMOS and NMOS oppositely, reducing simultaneous conduction through the rail.</p></div><div><h4>Output reversal</h4><p>Alternating diagonal device pairs reverses the voltage across the load.</p></div></div>
<p class="engineering-note"><strong>Design caveat.</strong> Complementary commands reduce shoot-through risk, but real hardware still needs dead-time and oscilloscope verification because device and driver delays are unequal.</p>
`,
    "storyTitle": "From four gate drivers to the 20 V prototype",
    "story": "<p class=\"detail-lead\">I started with a separate capacitor gate-driver circuit for each MOSFET, then simplified the PMOS drive when I chose a 20 V input.</p>\n<div class=\"iteration-list\">\n<article><span>01 / FIRST PROTOTYPE</span><div><h3>One gate driver per MOSFET</h3><p>The first H-bridge had four capacitor gate-driver circuits: one for each of the two PMOS and two NMOS devices.</p><figure class=\"detail-figure\"><img src=\"assets/inverter-four-cap.jpg\" alt=\"First breadboard H-bridge with four capacitor gate-driver circuits, one per MOSFET\" loading=\"lazy\"><figcaption>First prototype: four MOSFETs and four gate-driver capacitors.</figcaption></figure></div></article>\n<article><span>02 / 20 V INPUT</span><div><h3>Simplifying the PMOS gate drive</h3><p>When I decided to use a 20 V input, I removed the capacitor gate-driver setup for the two PMOS devices. I also removed the other two BJTs to improve efficiency. The revised PMOS drive pulls each gate toward ground to turn it on and returns it toward its source to turn it off. The two NMOS capacitor gate-driver circuits remained.</p><figure class=\"detail-figure\"><img src=\"assets/inverter-two-cap.jpg\" alt=\"Revised breadboard H-bridge with two gate-driver capacitors remaining\" loading=\"lazy\"><figcaption>Revised prototype: PMOS capacitor gate drivers removed; two NMOS driver capacitors retained.</figcaption></figure></div></article>\n<article><span>03 / LAST HARDWARE ITERATION</span><div><h3>A 16 V capacitor at 20 V</h3><p>In the last hardware iteration, I applied 20 V across a capacitor rated for 16 V. That exceeded its voltage rating and caused it to break down. The photo shows the H-bridge afterward, with one intact gate-driver capacitor remaining.</p><figure class=\"detail-figure\"><img src=\"assets/inverter-failure.jpg\" alt=\"Last breadboard H-bridge iteration after capacitor breakdown, with one intact electrolytic gate-driver capacitor remaining\" loading=\"lazy\"><figcaption>Last hardware iteration, after a 16 V capacitor broke down under 20 V.</figcaption></figure></div></article>\n</div>"
  },
  "oscilloscope": {
    "label": "PCB DESIGN & FPGA ACQUISITION / IN PROGRESS",
    "title": "Building Scopii",
    "technical": "<div class=\"scopii-interactive\"><iframe allowfullscreen=\"\" height=\"720\" loading=\"lazy\" src=\"https://personal-viewer.365.altium.com/client/index.html?feature=embed&amp;source=92155BB1-210F-4413-8E50-1EC63BB96544&amp;activeView=3D\" title=\"Scopii interactive PCB and 3D viewer\" width=\"1280\"></iframe></div><p class=\"fine\"><a class=\"text-link\" href=\"assets/oscilloscope-pcb-clean.png\" rel=\"noopener\" target=\"_blank\">View board image ↗</a></p><p class=\"detail-lead\">Our team at UC Berkeley is building Scopii—the name we chose for our two-channel, PC-connected oscilloscope. Its six-layer board brings together the probe circuitry, high-speed ADC, FPGA, and USB interface to turn analog inputs into waveform data for a PC.</p><h3>From ADC to waveform display</h3><p>I’m responsible for the acquisition and display path, starting with ADC selection and configuration and continuing through FPGA capture, sample buffering, packetization, and USB transfer. The next stage is the PC application that will display waveforms and send acquisition settings back to the instrument.</p><div class=\"detail-skills\"><div><h4>ADC capture</h4><p>Receive the ADS4229’s two 12-bit channels over source-synchronous LVDS DDR connections, using the forwarded data clock to capture the incoming samples.</p></div><div><h4>Data routing &amp; packetization</h4><p>Organize the captured channel data in the ECP5 and assemble it into packets for the host transfer path.</p></div><div><h4>FTDI streaming</h4><p>Move the packetized data onto the FT601Q’s 32-bit parallel interface and onward over USB 3.0 to a PC.</p></div><div><h4>Design specifications</h4><p>Two synchronized 12-bit ADC channels, a 250 MHz sampling clock, and an ECP5 LFE5U-25F FPGA. These describe the design; bring-up and measured performance validation remain ahead.</p></div></div><div class=\"scopii-document-links\"><a class=\"text-link\" href=\"assets/scopii-schematics.pdf\" rel=\"noopener\" target=\"_blank\">Full schematics (PDF) ↗</a><a class=\"text-link\" href=\"assets/scopii-pcb-layout.pdf\" rel=\"noopener\" target=\"_blank\">PCB layout (PDF) ↗</a></div><h3>System architecture</h3><figure class=\"detail-figure oscilloscope-diagram\"><a href=\"assets/oscilloscope-architecture.png\" rel=\"noopener\" target=\"_blank\"><img alt=\"Original oscilloscope block diagram from analog inputs through ADC, FPGA and FTDI to a computer\" loading=\"lazy\" src=\"assets/oscilloscope-architecture.png\"/></a><figcaption>System architecture · Analog conditioning → ADC → FPGA → FTDI → PC</figcaption></figure><h3>Six-layer PCB layout</h3><p>The board connects two analog input channels to the ADS4229 converter, then routes its differential outputs to the ECP5 FPGA. A parallel interface links the FPGA to the FT601Q USB bridge. These layers show the component interconnects, power distribution, and routing that bring the acquisition chain together.</p><div class=\"scope-layout-gallery\"><figure class=\"detail-figure\" data-layer=\"L1\"><a href=\"assets/oscilloscope-layer-l1-reference-centered.svg\" rel=\"noopener\" target=\"_blank\"><img alt=\"L1 · Top signal routing\" loading=\"lazy\" src=\"assets/oscilloscope-layer-l1-reference-centered.svg\"/></a><figcaption>L1 · Top signal routing</figcaption></figure><figure class=\"detail-figure\" data-layer=\"L2\"><a href=\"assets/oscilloscope-layer-l2-reference-centered.svg\" rel=\"noopener\" target=\"_blank\"><img alt=\"L2 · Ground plane\" loading=\"lazy\" src=\"assets/oscilloscope-layer-l2-reference-centered.svg\"/></a><figcaption>L2 · Ground plane</figcaption></figure><figure class=\"detail-figure\" data-layer=\"L3\"><a href=\"assets/oscilloscope-layer-l3-reference-centered.svg\" rel=\"noopener\" target=\"_blank\"><img alt=\"L3 · Internal signal routing\" loading=\"lazy\" src=\"assets/oscilloscope-layer-l3-reference-centered.svg\"/></a><figcaption>L3 · Internal signal routing</figcaption></figure><figure class=\"detail-figure\" data-layer=\"L4\"><a href=\"assets/oscilloscope-layer-l4-reference-centered.svg\" rel=\"noopener\" target=\"_blank\"><img alt=\"L4 · Ground plane\" loading=\"lazy\" src=\"assets/oscilloscope-layer-l4-reference-centered.svg\"/></a><figcaption>L4 · Ground plane</figcaption></figure><figure class=\"detail-figure\" data-layer=\"L5\"><a href=\"assets/oscilloscope-layer-l5-reference-centered.svg\" rel=\"noopener\" target=\"_blank\"><img alt=\"L5 · Power distribution and polygon pours\" loading=\"lazy\" src=\"assets/oscilloscope-layer-l5-reference-centered.svg\"/></a><figcaption>L5 · Power distribution and polygon pours</figcaption></figure><figure class=\"detail-figure\" data-layer=\"L6\"><a href=\"assets/oscilloscope-layer-l6-reference-centered.svg\" rel=\"noopener\" target=\"_blank\"><img alt=\"L6 · Bottom signal routing\" loading=\"lazy\" src=\"assets/oscilloscope-layer-l6-reference-centered.svg\"/></a><figcaption>L6 · Bottom signal routing</figcaption></figure></div><h3>Conversion, capture, and host transfer</h3><p>The schematic sections connect the analog input chain to FPGA acquisition and USB streaming. My work focuses on capturing the converter output, organizing the samples in memory, and framing the data for transfer to a PC.</p><section class=\"scope-schematic\"><p class=\"eyebrow\">01 / ANALOG SIGNAL CONDITIONING</p><h3>Analog front end · Preparing the probe signal</h3><p>The OPA140 and BUF802 work together to buffer the incoming probe signal, combining accurate low-frequency response with high-bandwidth performance. Their high input impedance reduces the load placed on the circuit being measured, while their low output impedance allows the signal to drive the following amplification and filtering stages without significant degradation.</p><figure class=\"detail-figure schematic-sheet\"><a href=\"assets/oscilloscope-analog-driver.png\" rel=\"noopener\" target=\"_blank\"><img alt=\"Analog front end · Differential ADC drive\" loading=\"lazy\" src=\"assets/oscilloscope-analog-driver.webp\"/></a><figcaption>Analog front end · Schematic sheet 4 · Open full resolution ↗</figcaption></figure></section><section class=\"scope-schematic\"><p class=\"eyebrow\">02 / ANALOG-TO-DIGITAL CONVERSION</p><h3>ADS4229 · Two-channel, 12-bit acquisition</h3><p>The ADS4229 digitizes both input channels at up to 250 MSPS with 12-bit resolution. An external SiT9365 provides the ADC’s 250 MHz differential sampling clock. This low-jitter MEMS oscillator uses temperature sensing and compensation to stabilize its frequency, with complementary LVDS outputs driving the ADC’s clock inputs. The ADC sends each channel’s data to the FPGA over six parallel LVDS pairs using double-data-rate (DDR) signaling. A forwarded data clock provides the timing reference for capturing both edges.</p><figure class=\"detail-figure schematic-sheet\"><a href=\"assets/oscilloscope-adc-clock.png\" rel=\"noopener\" target=\"_blank\"><img alt=\"ADS4229 · Sampling and LVDS output\" loading=\"lazy\" src=\"assets/oscilloscope-adc-clock.webp\"/></a><figcaption>ADS4229 · Schematic sheet 3 · Open full resolution ↗</figcaption></figure></section><section class=\"scope-schematic\"><p class=\"eyebrow\">03 / FPGA CAPTURE &amp; PACKETIZATION</p><h3>FPGA banks 2 &amp; 3 · Capture, buffering, and packetization</h3><p>Banks 2 and 3 receive the ADC’s LVDS data and forwarded clock. I’m developing the FPGA logic to capture data on both clock edges, reconstruct the 12-bit samples, and pair the channels in embedded RAM. The packetizer then groups buffered sample pairs, adds a header, and passes each frame to the FTDI interface.</p><figure class=\"detail-figure schematic-sheet\"><a href=\"assets/oscilloscope-fpga-lvds.png\" rel=\"noopener\" target=\"_blank\"><img alt=\"ECP5 FPGA · Source-synchronous ADC capture\" loading=\"lazy\" src=\"assets/oscilloscope-fpga-lvds.webp\"/></a><figcaption>FPGA banks 2 &amp; 3 · Schematic sheet 9 · Open full resolution ↗</figcaption></figure></section><section class=\"scope-schematic\"><p class=\"eyebrow\">04 / FPGA-TO-FTDI INTERFACE</p><h3>FPGA banks 6 &amp; 7 · Streaming framed samples</h3><p>Banks 6 and 7 connect the ECP5 to the FT601Q through a 32-bit, single-ended LVCMOS interface. The data bus carries packetized sample frames, while the FIFO clock, byte enables, and handshake signals coordinate transfers. This is the output side of my FPGA data path: moving buffered acquisition data into the USB bridge as the interface accepts it.</p><figure class=\"detail-figure schematic-sheet\"><a href=\"assets/oscilloscope-fpga-ftdi.png\" rel=\"noopener\" target=\"_blank\"><img alt=\"ECP5 FPGA · Packetized data to the host interface\" loading=\"lazy\" src=\"assets/oscilloscope-fpga-ftdi.webp\"/></a><figcaption>FPGA banks 6 &amp; 7 · Schematic sheet 12 · Open full resolution ↗</figcaption></figure></section><section class=\"scope-schematic\"><p class=\"eyebrow\">05 / USB STREAMING &amp; HOST CONNECTION</p><h3>FT601Q · USB 3.0 connection to the PC</h3><p>The FT601Q forms the final stage of the digital acquisition path, bridging a 32-bit parallel FIFO interface to USB 3.0 through the board’s USB-C connection. Its external 30 MHz crystal provides the reference for internal clock generation, and the USB connection also supplies board power. At a 100 MHz FIFO clock, the 32-bit interface has a maximum transfer rate of 400 MB/s; achieved PC throughput depends on the host and transfer implementation. This is an interface specification, not a measured result for our board.</p><figure class=\"detail-figure schematic-sheet\"><a href=\"assets/oscilloscope-usb-ftdi.png\" rel=\"noopener\" target=\"_blank\"><img alt=\"FT601Q · USB streaming\" loading=\"lazy\" src=\"assets/oscilloscope-usb-ftdi.webp\"/></a><figcaption>FT601Q · Schematic sheet 16 · Open full resolution ↗</figcaption></figure></section>",
    "storyTitle": "Building the instrument, end to end",
    "story": "<p class=\"detail-lead\">This team project is part of the IEEE-run Advanced PCB Engineering DeCal at UC Berkeley. It brings together board design, FPGA development, and PC software in a single measurement instrument.</p><h3>Owning the acquisition and display path</h3><p>My responsibility runs from the ADC to the waveform on the PC. I’m involved in selecting, configuring, and interfacing the ADC, and I own the FPGA capture, buffering, packetization, and FTDI transfer path. That responsibility also extends to the host software that will turn the incoming samples into an interactive waveform display.</p><h3>Learning through the APE DeCal</h3><p>Building Scopii is teaching me to think at the system level: how the probe input, analog conditioning, ADC, FPGA, USB interface, and waveform display work together as a measurement instrument. Beyond designing my own circuitry and acquisition logic, I’m learning how decisions across these stages affect signal integrity, bandwidth, noise, and reliable operation.</p><p>Through the APE DeCal, I’m developing practical experience with Altium schematics and PCB layout while collaborating on a shared design. The project makes mixed-signal engineering tangible: a circuit choice can change what reaches the ADC, clocking and routing affect sample capture, and buffering and transfer limits shape what the PC can display. Understanding those dependencies helps me evaluate my work against the performance of the complete instrument.</p><h3>Next: waveform display and instrument control</h3><p>I’ll build the PC application to receive sample frames over USB, display the waveforms, and send configuration commands back to the board. Planned controls include trigger settings and other acquisition options. Board bring-up and end-to-end validation are still ahead.</p><a class=\"text-link\" href=\"https://ape.berkie.ee/\" rel=\"noopener\" target=\"_blank\">Explore the APE DeCal ↗</a>"
},
  "cpu": {
    "label": "COMPUTER ARCHITECTURE / IN PROGRESS",
    "title": "32-bit RISC-V CPU",
    "technical": "<p class=\"detail-lead\">A 32-bit RISC-V processor I’m developing in Logisim-evolution for CS 61C at UC Berkeley.</p><p>The design connects an ALU, register file, immediate generator, control logic, branch comparator, and load/store blocks. Instruction execution and verification are still in progress.</p><h3>Processor architecture</h3><figure class=\"detail-figure\"><img alt=\"CPU architecture overview connecting instruction fields, control logic, registers, ALU, branch comparison, and memory access\" loading=\"lazy\" src=\"assets/cpu-overview.svg\"/><figcaption>Architecture overview of the current source blocks. Earlier Logisim screenshots above document the initial integration.</figcaption></figure><h3>Arithmetic logic unit</h3><p>32-bit arithmetic, logic, shifts, comparisons, and multiplication, selected through a common result multiplexer.</p><figure class=\"detail-figure\"><a href=\"assets/cpu-alu.png\" rel=\"noopener\" target=\"_blank\"><img alt=\"Logisim ALU circuit with arithmetic, bitwise, shift, compare, and multiply paths\" loading=\"lazy\" src=\"assets/cpu-alu.png\"/></a><figcaption>Logisim schematic · Click to enlarge</figcaption></figure><h3>Register file</h3><p>32 registers with two read ports, clocked write-back, and inspection outputs for debugging.</p><figure class=\"detail-figure\"><a href=\"assets/cpu-register-file.png\" rel=\"noopener\" target=\"_blank\"><img alt=\"Register file with write-selection decoder, dual read multiplexers, and debug outputs\" loading=\"lazy\" src=\"assets/cpu-register-file.png\"/></a><figcaption>Logisim schematic · Click to enlarge</figcaption></figure>",
    "storyTitle": "Learning computer architecture",
    "story": "<p>I’m building the processor’s component circuits and integrating them into a CPU datapath. Working in Logisim lets me trace how instructions move through registers, control logic, and the ALU, connecting the architecture I study in CS 61C to signals I can inspect and debug.</p>"
},
  "fusion": {
    "label": "EXPERIMENTAL PHYSICS / IN PROGRESS",
    "title": "IEC plasma confinement project",
    "technical": "<p class=\"detail-lead\">An experimental inertial electrostatic confinement device in development, bringing together vacuum-system integration and electrode design.</p><h3>Tools and skills</h3><div class=\"detail-skills\"><div><h4>System integration</h4><p>Vacuum chamber layout, electrode arrangement, and dual-stage pumping.</p></div><div><h4>Experimental design</h4><p>Low-pressure operating conditions and electrostatic ion-acceleration geometry.</p></div></div><h3>Design scope</h3><p>The planned arrangement uses a spherical inner electrode grid at −6 kV inside a grounded outer electrode and vacuum chamber. A dual-stage pumping system is being integrated to establish low-pressure conditions for plasma experiments and electrostatic ion acceleration.</p><h3>Current status</h3><p>In progress. The current materials describe development and integration; measured fusion performance is a future milestone.</p>",
    "storyTitle": "A curiosity about fusion",
    "story": "<div class=\"iec-notebook\"><section class=\"iec-journal-intro\"><h3>Why I started this</h3><p>I started this project independently because I’m fascinated by physics and how matter behaves at high energies. I wanted to move beyond studying the theory and explore the conditions required for nuclear fusion through hands-on experimentation.</p></section><section class=\"iec-journal-physics\"><h3>The physics I’m curious about</h3><div class=\"iec-observations\"><article><h4><span aria-hidden=\"true\">↓</span> Chamber pressure</h4><p>Reducing pressure increases the ions’ mean free path, allowing them to travel farther between collisions. I’m interested in how that changes their path through the chamber.</p></article><article><h4><span aria-hidden=\"true\">↑</span> Applied voltage</h4><p>A greater accelerating potential lets ions gain more kinetic energy, increasing their ability to overcome electrostatic repulsion between nuclei.</p></article></div><p class=\"iec-journal-question\">I’m exploring how these two parameters interact in establishing the conditions needed for fusion.</p></section><section class=\"iec-journal-setup\"><h3>Equipment and setup</h3><table class=\"iec-equipment-table\" aria-label=\"IEC experimental equipment\"><tbody><tr><th scope=\"row\">High-voltage supply</th><td>12 kV AC</td></tr><tr><th scope=\"row\">Vacuum system</th><td>Dual-stage pumping · approximately 3 Pa minimum pressure achieved</td></tr><tr><th scope=\"row\">Enclosure</th><td>1/2-inch polycarbonate</td></tr></tbody></table></section><p class=\"iec-journal-progress\"><span>Work in progress</span> I’m still developing the setup and learning from the process. I haven’t demonstrated fusion.</p></div>"
},
  "bytes": {
    "label": "SOFTWARE & ENTREPRENEURSHIP / MAY 2021–APR 2025",
    "title": "Software and automation at Bytes",
    "technical": "<p class=\"detail-lead\">I co-founded Bytes.io in May 2021 and helped build the business from the ground up, shaping our service model, client acquisition, team roles, and day-to-day operations. As the company grew, I built the systems behind its operations: automating restaurant onboarding and menu generation, bringing six data sources into a shared database, generating performance reports, monitoring order data, and reconciling storefront records across platforms. These tools reduced manual work and supported a growing client base, with analytics covering more than 2,000 storefronts. My work with Bytes continued through April 2025.</p><section class=\"bytes-explainer\" aria-labelledby=\"bytes-explainer-title\"><h3 id=\"bytes-explainer-title\">What Bytes does</h3><p>Bytes helps brick-and-mortar restaurants reach more customers through online delivery platforms. We turn categories from an existing restaurant’s menu into focused virtual brands, each with its own name, menu, and product presentation. A kitchen serving a broad menu can offer separate storefronts for breakfast burritos, pizza, or chicken using the food it already prepares.</p><p>Customers order from those storefronts, and the same restaurant kitchen prepares the food. Bytes supports the storefront setup and operations; the software I built made menu creation, reporting, and reconciliation easier to manage as the network grew.</p><div class=\"bytes-explainer-images\"><figure class=\"detail-figure\"><a href=\"assets/bytes-virtual-brands.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/bytes-virtual-brands.jpg\" alt=\"Bytes explainer showing several focused virtual restaurant brands created from one restaurant’s menu\" width=\"1920\" height=\"1440\" loading=\"lazy\"></a><figcaption>One kitchen, multiple online storefronts.</figcaption></figure><figure class=\"detail-figure\"><a href=\"assets/bytes-menu-presentation.jpg\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/bytes-menu-presentation.jpg\" alt=\"Bytes example comparing a focused branded menu with the original restaurant menu on a delivery platform\" width=\"1920\" height=\"1440\" loading=\"lazy\"></a><figcaption>Focused menus with clear product photos.</figcaption></figure></div></section><h3>Tools and skills</h3><div class=\"detail-skills\"><div><h4>Software and AI</h4><p>Python, GCP, GPT-3.5 prompting, inventory parsing, and automated menu generation.</p></div><div><h4>Data infrastructure</h4><p>PostgreSQL on AWS RDS, relational data modeling, Pandas ETL, and AWS Lambda.</p></div><div><h4>Automation and monitoring</h4><p>EventBridge triggers, order-data checks, Colab reporting, and report distribution.</p></div><div><h4>Record matching</h4><p>Jaccard similarity, cross-system reconciliation, and low-confidence match review.</p></div></div><h3>1. AI-assisted menu creation</h3><p>In 2023, I developed a Python and GCP workflow that parsed restaurant inventory and used GPT-3.5 prompting to generate themed virtual concepts. The tool reduced onboarding time by 97% and generated more than 1,000 storefronts, converting a manual operational bottleneck into a repeatable software pipeline.</p><h3>2. Centralized data and reporting</h3><p>I designed a relational PostgreSQL system on AWS RDS that unified six fragmented data sources. Python and Pandas ETL jobs running through Lambda automated data processing and supported analytics for more than 2,000 storefronts.</p><p>I also built Colab tools for querying store-level metrics, distributing reports, and sending region-wide updates. EventBridge and Lambda monitoring checked critical order data so operational issues could be detected sooner.</p><h3>3. Financial reconciliation</h3><p>I built a reconciliation tool that matched storefront records across marketplaces, databases, and order systems using Jaccard similarity. Low-confidence matches were routed for human review, reducing audit time by more than 90% without hiding ambiguous records.</p><a class=\"button\" href=\"https://trybytes.ai/\" target=\"_blank\" rel=\"noopener\">Visit Bytes ↗</a>",
    "storyTitle": "Co-founding and building Bytes",
    "story": "<p class=\"detail-lead\">I co-founded Bytes in May 2021 and helped take it from an early idea to an operating restaurant-technology platform through April 2025.</p><h3>My contributions as a co-founder</h3><p>As a co-founder, I worked across the full path from problem definition to deployed systems. I translated operational needs into software, built the data foundation, automated high-volume workflows, and maintained the tools that the business relied on as it grew.</p><h3>Hiring and building the team</h3><p>Once we had our first ten clients, the next challenge was giving the company room to grow. I defined roles, documented how the work got done, and hired our first employee. I remember feeling the weight of that decision: someone else was choosing to build with us. It pushed me to think more carefully about how I communicated expectations and supported the people doing the work.</p><p>As those early hires became a team, I learned to pay attention to what each person brought to it. I wanted people to have a clear part of the company they could shape and feel proud of. Working through decisions together and seeing colleagues take pride in our progress became some of the most meaningful parts of building Bytes. That experience shaped how I approach engineering teams: make the work understandable, listen to different perspectives, and give people room to take ownership.</p><h3>Representing Bytes</h3><p>As a cofounder, I represented Bytes at networking events, built relationships with restaurant operators, and introduced prospective clients and partners to our service model.</p><div class=\"bytes-events-gallery\"><figure class=\"detail-figure\"><a href=\"assets/bytes-networking.jpg\" rel=\"noopener\" target=\"_blank\"><img alt=\"Hashem talking with attendees at a Bytes networking event\" loading=\"lazy\" src=\"assets/bytes-networking.jpg\"/></a><figcaption>At a Bytes networking event.</figcaption></figure><figure class=\"detail-figure\"><a href=\"assets/bytes-delicious-booth.jpg\" rel=\"noopener\" target=\"_blank\"><img alt=\"Delicious Bytes event booth with branded backdrop, restaurant-growth banner, and printed materials\" loading=\"lazy\" src=\"assets/bytes-delicious-booth.jpg\"/></a><figcaption>Delicious Bytes booth and event materials.</figcaption></figure></div><a class=\"text-link\" href=\"https://trybytes.ai/\" rel=\"noopener\" target=\"_blank\">Visit Bytes ↗</a><h3>Bytes team and events</h3><figure class=\"detail-figure detail-video\"><video aria-label=\"Silent video from Bytes\" autoplay=\"\" loop=\"\" muted=\"\" playsinline=\"\" poster=\"assets/bytes-video.jpg\" preload=\"metadata\"><source src=\"assets/bytes-video.mp4\" type=\"video/mp4\"/>Your browser does not support this video.</video><figcaption>A short look at Bytes. <button class=\"text-link\" data-video-toggle=\"\" type=\"button\">Pause video</button></figcaption></figure>"
}
};

projects.radar.technical=projects.radar.technical.replace(
  '<img src="assets/field.webp" alt="Atmospheric radar system deployed at Jornada Experimental Range in New Mexico" loading="lazy"><figcaption>Field system at Jornada Experimental Range, New Mexico.</figcaption>',
  '<img src="assets/tower.webp" alt="Meteorological tower and atmospheric instruments at Jornada Experimental Range" loading="lazy"><figcaption>Meteorological tower and field instruments at Jornada Experimental Range, New Mexico.</figcaption>'
);

function silenceVideo(video){
 const enforceSilence=()=>{
  video.defaultMuted=true;
  if(!video.muted)video.muted=true;
  if(video.volume!==0)video.volume=0;
 };
 enforceSilence();
 video.addEventListener('volumechange',enforceSilence);
 video.addEventListener('play',enforceSilence);
}
document.querySelectorAll('video').forEach(silenceVideo);

const labSnapshots = document.querySelector('[data-lbnl-snapshots]');
if (labSnapshots) {
 const slides = Array.from(labSnapshots.querySelectorAll('.lbnl-snapshot-slides > figure'));
 const controls = labSnapshots.querySelector('.lbnl-snapshot-controls');
 let index = 0;
 let inView = false;

 function showSnapshot(step) {
  slides[index].hidden = true;
  index = (index + step + slides.length) % slides.length;
  slides[index].hidden = false;
 }

 for (const [button, step] of [['prev', -1], ['next', 1]]) {
  controls.querySelector('[data-snapshot-' + button + ']').addEventListener('click', () => showSnapshot(step));
 }
 new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }, {threshold: 0.25}).observe(labSnapshots);
 controls.hidden = false;
 setInterval(() => {
  if (inView && !document.hidden && !document.querySelector('dialog[open]')) showSnapshot(1);
 }, 5000);
}


function setupGifPairs(container){
 container.querySelectorAll('[data-gif-pair]').forEach(pair=>{
  let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toggle=pair.querySelector('[data-gif-toggle]');
  const update=()=>{
   pair.querySelectorAll('[data-gif-src]').forEach(img=>{img.src=paused?img.dataset.stillSrc:img.dataset.gifSrc;});
   toggle.textContent=paused?'Play animations':'Pause animations';
   toggle.setAttribute('aria-pressed',String(paused));
  };
  toggle.addEventListener('click',()=>{paused=!paused;update();});
  update();
 });
}

// Portrait assets reviewed against their displayed orientation and existing crops.
const portraitFigureAssets=new Set([
 'radar-integrated.jpg','tower.webp','field.webp','outdoor-testing.jpg',
 'inverter-four-cap.jpg','inverter-two-cap.jpg','inverter-failure.jpg',
 'bytes-networking.jpg','relay-demo-poster.jpg','bytes-video.jpg'
]);
function compactFigureDescriptions(container){
 container.querySelectorAll('figure.detail-figure').forEach(figure=>{
  if(figure.closest('.portrait-description-row,.iteration-list,.bytes-events-gallery'))return;
  const media=figure.querySelector('img,video');
  if(!media)return;
  const source=media.tagName==='VIDEO'?media.getAttribute('poster'):media.getAttribute('src');
  const asset=(source||'').split('?')[0].split('/').pop();
  if(!portraitFigureAssets.has(asset))return;
  // Existing galleries retain their own media and caption grouping.
  if(figure.closest('.code-evidence-grid,.radar-integration-pair,.radar-power-media,.reflector-animations,.detail-photo-pair,.inverter-hero-grid'))return;
  if(!figure.querySelector('figcaption'))return;
  const paragraphs=[];
  let previous=figure.previousElementSibling;
  while(previous&&previous.matches('p:not(.eyebrow):not(.chapter-number):not(.fine):not(.reference-line):not(.engineering-note)')){
   paragraphs.unshift(previous);
   previous=previous.previousElementSibling;
  }
  if(!paragraphs.length)return;
  const row=document.createElement('div');
  row.className='portrait-description-row';
  const description=document.createElement('div');
  description.className='figure-description-copy';
  paragraphs[0].before(row);
  paragraphs.forEach(paragraph=>description.appendChild(paragraph));
  row.append(description,figure);
  // The original figcaption stays beneath the media inside its figure.
 });
}

function layoutSchematicDescriptions(container){
 container.querySelectorAll('figure.detail-figure').forEach((figure,index)=>{
  const image=figure.querySelector('img');
  if(!image||!image.getAttribute('src').startsWith('assets/cpu-')||figure.closest('.scope-schematic'))return;
  const blocks=[];
  let previous=figure.previousElementSibling;
  while(previous&&previous.matches('p')){blocks.unshift(previous);previous=previous.previousElementSibling;}
  if(!previous||!previous.matches('h3'))return;
  blocks.unshift(previous);
  const section=document.createElement('section');
  section.className='scope-schematic cpu-schematic';
  if(!previous.id)previous.id='cpu-schematic-'+index;
  section.setAttribute('aria-labelledby',previous.id);
  previous.before(section);
  blocks.forEach(block=>section.appendChild(block));
  figure.classList.add('schematic-sheet');
  section.appendChild(figure);
 });
 container.querySelectorAll('.scope-schematic').forEach(section=>{
  if(section.classList.contains('schematic-description-row'))return;
  const figure=section.querySelector('.schematic-sheet');
  if(!figure)return;
  const description=document.createElement('div');
  description.className='schematic-description';
  Array.from(section.children).filter(child=>child!==figure).forEach(child=>description.appendChild(child));
  section.prepend(description);
  section.classList.add('schematic-description-row');
 });
}

const dialog=document.querySelector('dialog'),content=document.querySelector('#dialog-content');
dialog.setAttribute('aria-labelledby','detail-title');
function openProject(key){const p=projects[key];if(!p)return;content.innerHTML=`<header class="detail-header"><p class="eyebrow">${p.label}</p><h2 id="detail-title">${p.title}</h2></header><nav class="detail-nav" aria-label="Project sections"><button type="button" data-jump="technical">01 / Project details</button><button type="button" data-jump="experience">02 / My experience</button><button type="button" data-dismiss>Close ×</button></nav><section class="detail-section" id="detail-technical" aria-labelledby="technical-title"><p class="eyebrow">01 / PROJECT DETAILS</p><h2 id="technical-title">Project details</h2>${p.technical}</section><section class="detail-section detail-experience" id="detail-experience" aria-labelledby="experience-title"><p class="eyebrow">02 / MY EXPERIENCE</p><h2 id="experience-title">${p.storyTitle}</h2>${p.story}</section>`;content.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>document.getElementById('detail-'+b.dataset.jump).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})));content.querySelectorAll('.radar-case-map a').forEach(link => {
  link.addEventListener('click', event => {
    const target = content.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.focus({preventScroll: true});
    target.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start'
    });
  });
});content.querySelector('[data-dismiss]').addEventListener('click',()=>dialog.close());dialog.showModal();if(signalCursor)dialog.appendChild(signalCursor);dialog.scrollTop=0;setupLayoutSlideshow(content);updateDeploymentDays(content);compactFigureDescriptions(content);layoutSchematicDescriptions(content);setupGifPairs(content);content.querySelectorAll('video').forEach(silenceVideo);content.querySelectorAll('video').forEach(video=>{
 const toggle=video.closest('figure').querySelector('[data-video-toggle]');
 const updateToggle=()=>{if(toggle)toggle.textContent=video.paused?'Play video':'Pause video';};
 if(toggle)toggle.addEventListener('click',()=>{if(video.paused){video.play().catch(updateToggle);}else{video.pause();}});
 video.addEventListener('play',updateToggle);
 video.addEventListener('pause',updateToggle);
 video.play().catch(updateToggle);
 updateToggle();
});}
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>{history.pushState({project:true},'',projectPath(b.dataset.project));openProject(b.dataset.project);}));
document.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});

dialog.addEventListener('close',()=>{if(!syncingProjectRoute&&projectFromPath())history.pushState({},'','/');content.querySelectorAll('video').forEach(video=>video.pause());content.querySelectorAll('[data-gif-src]').forEach(img=>{img.src=img.dataset.stillSrc;});if(signalCursor)document.body.appendChild(signalCursor);});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('reveal');observer.unobserve(entry.target)}}),{threshold:.08});
 document.querySelectorAll('.section-head,.photo-grid,.project-grid').forEach(el=>observer.observe(el));
}

const bytesEventVideo=document.querySelector('.bytes-event video');
if(bytesEventVideo){
 bytesEventVideo.muted=true;
 const startBytesVideo=()=>bytesEventVideo.play().catch(()=>{});
 startBytesVideo();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)startBytesVideo()});
 if('IntersectionObserver' in window){
  new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting)startBytesVideo();
  }),{threshold:.12}).observe(bytesEventVideo);
 }
}

const signalCursor=document.querySelector('.signal-cursor');
if(signalCursor&&matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 const interactive='a,button,[data-project],summary,input,textarea,select,video';
 let cursorX=-60,cursorY=-60,frame;
 const setCursorState=target=>signalCursor.classList.toggle('is-active',Boolean(target&&target.closest(interactive)));
 const drawCursor=()=>{signalCursor.style.transform=`translate3d(${cursorX-13}px,${cursorY}px,0)`;frame=null};
 document.addEventListener('pointermove',event=>{cursorX=event.clientX;cursorY=event.clientY;signalCursor.classList.remove('is-hidden');setCursorState(document.elementFromPoint(cursorX,cursorY));if(!frame)frame=requestAnimationFrame(drawCursor)});
 document.addEventListener('pointerover',event=>setCursorState(event.target));
 document.addEventListener('pointerdown',()=>signalCursor.classList.add('is-down'));
 document.addEventListener('pointerup',()=>signalCursor.classList.remove('is-down'));
 document.addEventListener('pointerleave',()=>signalCursor.classList.add('is-hidden'));
 window.addEventListener('blur',()=>signalCursor.classList.add('is-hidden'));
}

function updateDeploymentDays(container){
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());
 const get=type=>Number(parts.find(part=>part.type===type).value);
 const today=Date.UTC(get('year'),get('month')-1,get('day'));
 const days=Math.max(0,Math.floor((today-Date.UTC(2026,6,1))/86400000));
 container.querySelectorAll('[data-deployment-days]').forEach(el=>el.textContent=days.toLocaleString());
}
setInterval(()=>updateDeploymentDays(document),60000);

let layoutSlideCleanup;
function setupLayoutSlideshow(container){
 if(layoutSlideCleanup)layoutSlideCleanup();
 const gallery=container.querySelector('.scope-layout-gallery');
 if(!gallery)return;
 const slides=Array.from(gallery.children);
 gallery.classList.add('layout-slideshow');
 gallery.setAttribute('role','region');gallery.setAttribute('aria-label','PCB layer slideshow');
 const controls=document.createElement('div');controls.className='layout-slide-controls';
 controls.innerHTML='<button type="button" data-slide-prev aria-label="Previous PCB layer">← Previous</button><button type="button" data-slide-toggle>Pause</button><span class="layout-slide-pages"></span><button type="button" data-slide-next aria-label="Next PCB layer">Next →</button>';
 gallery.append(controls);
 const pages=controls.querySelector('.layout-slide-pages');
 let current=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
 const toggle=controls.querySelector('[data-slide-toggle]');
 const buttons=slides.map((slide,i)=>{
  const b=document.createElement('button');b.type='button';b.textContent=slide.dataset.layer||'L'+(i+1);b.setAttribute('aria-label','Show '+b.textContent+' layer');b.addEventListener('click',()=>{show(i);pause();});pages.append(b);return b;
 });
 function show(i){current=(i+slides.length)%slides.length;slides.forEach((slide,j)=>{slide.hidden=j!==current;});buttons.forEach((b,j)=>b.setAttribute('aria-current',j===current?'true':'false'));}
 function sync(){clearInterval(timer);toggle.textContent=playing?'Pause':'Play';toggle.setAttribute('aria-label',playing?'Pause automatic slideshow':'Play automatic slideshow');if(playing)timer=setInterval(()=>{if(!document.hidden&&dialog.open&&!gallery.matches(':hover')&&!gallery.contains(document.activeElement))show(current+1);},3000);}
 function pause(){playing=false;sync();}
 controls.querySelector('[data-slide-prev]').addEventListener('click',()=>{show(current-1);pause();});
 controls.querySelector('[data-slide-next]').addEventListener('click',()=>{show(current+1);pause();});
 toggle.addEventListener('click',()=>{playing=!playing;sync();});
 show(0);sync();
 layoutSlideCleanup=()=>clearInterval(timer);
 dialog.addEventListener('close',layoutSlideCleanup,{once:true});
}


// Clean project links, including direct entry from GitHub Pages route pages.
const projectSlugs={oscilloscope:'scopii',cpu:'riscv',inverter:'inverter',fusion:'iec',radar:'berkeley-lab',bytes:'bytes'};
let syncingProjectRoute=false;
function projectPath(key){return '/'+projectSlugs[key]+'/';}
function projectFromPath(){const slug=location.pathname.replace(/^\/|\/$/g,'');return Object.keys(projectSlugs).find(key=>projectSlugs[key]===slug);}
function syncProjectRoute(){
 syncingProjectRoute=true;
 const key=projectFromPath();
 if(key)openProject(key);else if(dialog.open)dialog.close();
 syncingProjectRoute=false;
}
const entryParams=new URLSearchParams(location.search);
const entrySlug=entryParams.get('project');
const entryKey=Object.keys(projectSlugs).find(key=>projectSlugs[key]===entrySlug);
if(entryKey){entryParams.delete('project');const query=entryParams.toString();history.replaceState({},'',projectPath(entryKey)+(query?'?'+query:'')+location.hash);}
window.addEventListener('popstate',syncProjectRoute);
syncProjectRoute();
