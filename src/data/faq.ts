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
    a: "A comma-separated CSV with wind direction in degrees (0 to 360) in the first column and wind speed in m/s in the second column. You can download a CSV template from the tool.",
    body: `<p>Your CSV file needs two columns, in this order:</p>
<ul>
<li>wind direction in degrees (0 to 360)</li>
<li>wind speed in m/s</li>
</ul>
<p>Extra columns after the second one are ignored. Most datasets from weather stations and meteorological services follow this format and can be used directly. See the <a href="/docs/data-format/">data format guide</a> for details.</p>`,
    featured: true,
  },
  {
    id: "direction-convention",
    q: "What direction convention does this tool use?",
    a: "By default the tool plots each direction value as given. Standard weather-station data (the direction the wind comes from, 0 degrees = north, clockwise) gives the conventional wind rose with no changes. If your data records the direction the wind is heading, choose From in the Direction dropdown to rotate every value by 180 degrees.",
    body: `<p>By default the tool plots each direction value <strong>as given</strong>. Standard weather-station data uses the meteorological convention (the direction the wind comes from, 0° = north, clockwise), so it gives the conventional wind rose with no changes. If your data records the direction the wind is heading instead, choose <strong>From</strong> in the Direction dropdown to rotate every value by 180°. <a href="/docs/wind-direction-convention/">Read more about direction conventions</a>.</p>`,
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
