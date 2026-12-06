import { SITE } from "../config/site";

export interface FAQItem {
  /** Used as the anchor, for example /faq/#feedback. */
  id?: string;
  q: string;
  /** Plain text. Used for the FAQPage structured data and as the visible answer. */
  a: string;
  /** Optional rich HTML shown instead of `a` (lists, links). Keep it equivalent to `a`. */
  body?: string;
  cta?: { label: string; href: string };
  /** Shown in the short FAQ on the home page. The /faq page shows every item. */
  featured?: boolean;
}

// One list feeds the home FAQ, the /faq page and the FAQPage structured data.
export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "what-is-a-wind-rose",
    q: "What is a wind rose?",
    a: "A wind rose is a circular diagram that shows the distribution of wind direction and wind speed at a particular location over a specific period of time. Each spoke represents a compass direction, and the length of each spoke indicates how often the wind blows from that direction. Different colors represent different wind speed ranges.",
    body: "<p>A <strong>wind rose</strong> is a circular diagram that shows the distribution of wind direction and wind speed at a particular location over a specific period of time. Each spoke represents a compass direction, and the length of each spoke indicates the frequency or magnitude of wind from that direction. Different colors typically represent different wind speed ranges, making it easy to identify patterns at a glance.</p>",
    featured: true,
  },
  {
    id: "why-use-wind-rose-charts",
    q: "Why use wind rose charts?",
    a: "Wind rose charts help professionals and researchers quickly identify dominant wind directions and typical wind speeds, which is essential for applications ranging from weather forecasting to wind farm planning.",
  },
  {
    id: "how-to-read-a-wind-rose",
    q: "How do I read a wind rose?",
    a: "Each spoke is a compass direction and its length is how often the wind falls in that sector, as a percentage of all observations. Each color is a wind speed range, stacked from the lowest speed at the centre to the highest at the tip. The longest spoke is the prevailing wind direction.",
    body: `<p>A wind rose summarizes many wind observations at one place: which directions the wind blows from most often, and how strong it usually is.</p>
<ul>
<li><strong>Spokes</strong>: each spoke is one compass sector (4, 8 or 16). More sectors give more detail but need more data to look smooth.</li>
<li><strong>Spoke length</strong>: how often the wind falls in that sector, as a percentage of all observations. Read it against the percentage rings.</li>
<li><strong>Colors</strong>: each color is a wind speed range, stacked from the lowest speed at the centre to the highest at the tip.</li>
<li><strong>Table</strong>: the table next to the chart shows the exact percentage in every direction and speed bin.</li>
<li><strong>Prevailing wind</strong>: the longest spoke. One dominant spoke means a steady wind, several similar spokes mean variable wind.</li>
</ul>`,
  },
  {
    id: "common-applications",
    q: "Common applications",
    a: "Meteorology and weather studies, sailing and marine navigation, wind energy, air quality and pollution studies, data analysis and visualization, and agriculture and environmental management.",
    body: `<ul>
<li><strong>Meteorology &amp; Weather Studies</strong>: analyze historical weather patterns, seasonal variations, and climate research.</li>
<li><strong>Sailing &amp; Marine Navigation</strong>: plan routes, understand prevailing winds, and optimize sailing strategies.</li>
<li><strong>Wind Energy &amp; Renewable Energy</strong>: assess wind farm site viability, turbine placement, and energy generation potential.</li>
<li><strong>Air Quality &amp; Pollution Studies</strong>: track pollutant dispersion patterns and identify pollution sources.</li>
<li><strong>Data Analysis &amp; Visualization</strong>: visualize directional data in GIS, environmental monitoring, and research.</li>
<li><strong>Agriculture &amp; Environmental Management</strong>: understand local wind patterns for crop growth, pesticide application, and erosion control.</li>
</ul>`,
  },
  {
    id: "how-to-use",
    q: "How do I make a wind rose with this tool?",
    a: "Prepare a CSV with direction and speed, upload it, adjust compass points, speed range and bin size, and download the chart as a PNG using the Plotly controls. No installation or software purchase is needed.",
    body: `<ol>
<li><strong>Prepare CSV data</strong>: gather your wind data in CSV format with columns for direction and speed.</li>
<li><strong>Upload</strong>: click the "Upload CSV File" button to upload your file.</li>
<li><strong>Configure</strong>: adjust compass points, speed range, bin size, and direction mode.</li>
<li><strong>Generate</strong>: your wind rose chart is created instantly.</li>
<li><strong>Download or share</strong>: save your chart as a PNG image using the Plotly controls.</li>
</ol>
<p>No installation required, no software purchase needed.</p>`,
    featured: true,
  },
  {
    id: "data-format",
    q: "What data format do I need?",
    a: "A comma-separated CSV with wind direction in degrees (0 to 360) in the first column and wind speed in m/s in the second column. Extra columns are ignored. Speeds outside the minimum and maximum speed you set are left out of the chart. If your speeds are in knots, km/h or mph, convert them to m/s first. You can download a CSV template from the tool.",
    body: `<p>Your CSV file needs two comma-separated columns, in this order:</p>
<ul>
<li><strong>wind direction</strong> in degrees (0 to 360), where 0 is north, 90 is east, 180 is south and 270 is west</li>
<li><strong>wind speed</strong> in m/s</li>
</ul>
<p>Extra columns after the second one are ignored. Use a dot as the decimal separator (5.2, not 5,2). Speeds below the minimum speed or above the maximum speed you set in the configuration are left out of the chart, so widen the range if you expect stronger winds. If your speeds are in knots, km/h or mph, convert them to m/s before uploading. Most datasets from weather stations and meteorological services follow this format. You can download a CSV template from the tool.</p>`,
    featured: true,
  },
  {
    id: "direction-convention",
    q: "What direction convention does this tool use?",
    a: "By default the tool plots each direction value as given. Standard weather-station data (the direction the wind comes from, 0 degrees = north, clockwise) gives the conventional wind rose with no changes. If your data records the direction the wind is heading, choose From in the Direction dropdown to rotate every value by 180 degrees.",
    body: `<p>By default the tool plots each direction value <strong>as given</strong>. Standard weather-station data uses the meteorological convention (the direction the wind comes from, 0° = north, clockwise), so it gives the conventional wind rose with no changes. If your data records the direction the wind is heading instead, choose <strong>From</strong> in the Direction dropdown to rotate every value by 180°.</p>`,
    featured: true,
  },
  {
    id: "compass-points",
    q: "What compass point options are available?",
    a: "You can choose 4 directions (N, E, S, W), 8 directions (N, NE, E, SE, S, SW, W, NW), or 16 directions (N, NNE, NE, ENE, and so on). More directions give a more granular wind rose, while fewer directions often give a cleaner chart for small datasets.",
  },
  {
    id: "colors",
    q: "Can I customize the color scheme?",
    a: "Yes. Click the color button to choose from several Plotly and D3 color scales: Plotly, D3, G10, T10, and Alphabet. Each scale is designed for distinct categories and works well for distinguishing speed bins.",
  },
  {
    id: "how-it-works",
    q: "How does the wind rose generator work?",
    a: "It is a static web page. Your CSV is read by JavaScript in your browser, binned by compass direction and by speed, converted to percentages, and drawn with Plotly.js as a polar bar chart. No server receives your data, and the source code is open on GitHub.",
    body: `<p>The generator is a static web page with no server. Your CSV is read and plotted by JavaScript in your own browser.</p>
<ol>
<li><strong>Read the CSV</strong> with the browser FileReader API.</li>
<li><strong>Bin by direction</strong>: each value goes into one of 4, 8 or 16 compass sectors, centred on the compass points.</li>
<li><strong>Bin by speed</strong>: each speed goes into a range between your minimum and maximum speed, in steps of the bin size. Values outside the range are dropped.</li>
<li><strong>Convert to percentages</strong>: the counts in each direction and speed bin are divided by the total.</li>
<li><strong>Draw the chart</strong> with <a href="https://plotly.com/javascript/">Plotly.js</a>: one polar bar (barpolar) trace per speed bin, stacked from the centre.</li>
</ol>
<p>The source code is open on <a href="https://github.com/ryanalvita/windrose" target="_blank" rel="noopener">GitHub</a>.</p>`,
  },
  {
    id: "free-and-private",
    q: "Is the generator free to use?",
    a: "Yes, the tool is completely free and open source. It runs entirely in your browser, so your data is never uploaded to any server. You can download the generated chart as a PNG image using the Plotly controls.",
    featured: true,
  },
  {
    id: "mobile",
    q: "Can I use this on mobile?",
    a: "Yes. The tool is responsive and works on both desktop and mobile devices. For larger CSV files, a desktop or laptop is recommended.",
  },
  {
    id: "feedback",
    q: "How do I send feedback or report a bug?",
    a: "Your feedback helps make the tool better. Whether you found a bug, have a feature idea, or want to share how you use the wind rose generator, reach out by email or open an issue on GitHub.",
    body: `<p>Your feedback helps make this tool better for everyone. Whether you have found a bug, have a feature suggestion, or just want to share how you use the wind rose generator, I would love to hear from you.</p>
<p>Reach out by <a href="${SITE.links.email}">email</a> or open an issue on <a href="${SITE.links.issues}" target="_blank" rel="noopener">GitHub</a>.</p>`,
    cta: { label: "Open GitHub Issues", href: SITE.links.issues },
    featured: true,
  },
  {
    id: "support",
    q: "How can I support this project?",
    a: "I develop and maintain this application on my own, in my spare time. The goal is to keep it free and without ads. If it saved you time, you can buy me a coffee.",
    cta: { label: "Buy me a coffee", href: SITE.links.coffee },
    featured: true,
  },
];
